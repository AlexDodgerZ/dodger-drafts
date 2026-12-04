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

## Blight Mound
{2}{B} — Enchantment — rare
Attacking Pests you control get +1/+0 and have menace.
Whenever a nontoken creature you control dies, create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life."

## Retrieve
{2}{G} — Sorcery — uncommon
Return up to one target creature card and up to one target noncreature permanent card from your graveyard to your hand. Exile Retrieve.

## Molting Harpy
{B} — Creature — Harpy Mercenary — 2/1 — uncommon
Flying
At the beginning of your upkeep, sacrifice this creature unless you pay {2}.

## The Inner Light
{3}{G}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Return target green or white creature card from your graveyard to the battlefield.
II — Choose target creature. Whenever it deals combat damage to a player this turn, you draw that many cards.
III — You gain life equal to the greatest power among creatures you control. Create a Treasure token.

## Sensory Deprivation
{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -3/-0.

## Wake Thrasher
{2}{U} — Creature — Merfolk Soldier — 1/1 — rare
Whenever a permanent you control becomes untapped, this creature gets +1/+1 until end of turn.

## Altac Bloodseeker
{1}{R} — Creature — Human Berserker — 2/1 — uncommon
Whenever a creature an opponent controls dies, this creature gets +2/+0 and gains first strike and haste until end of turn. (It deals combat damage before creatures without first strike, and it can attack and {T} as soon as it comes under your control.)

## Sokka's Haiku
{3}{U}{U} — Instant — Lesson — uncommon
Counter target spell.
Draw a card, then mill three cards.
Untap target land.

## Invasion of Kaldheim // Pyre of the World Tree
{3}{R} — Battle — Siege // Enchantment — rare
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, exile all cards from your hand, then draw that many cards. Until the end of your next turn, you may play cards exiled this way. // Discard a land card: This enchantment deals 2 damage to any target.
Whenever you discard a land card, exile the top card of your library. You may play that card this turn.

## Mirror of Galadriel
{2} — Legendary Artifact — uncommon
{5}, {T}: Scry 1, then draw a card. This ability costs {1} less to activate for each legendary creature you control.

## Archive Trap
{3}{U}{U} — Instant — Trap — rare
If an opponent searched their library this turn, you may pay {0} rather than pay this spell's mana cost.
Target opponent mills thirteen cards.

## One with Nothing
{B} — Instant — rare
Discard your hand.

## Jangling Automaton
{3} — Artifact Creature — Construct — 3/2 — common
Whenever this creature attacks, untap all creatures defending player controls.

## Vengeful Strangler // Strangling Grasp
{1}{B} — Creature — Human Rogue // Enchantment — Aura — 2/1 — uncommon
This creature can't block.
When this creature dies, return it to the battlefield transformed under your control attached to target creature or planeswalker an opponent controls. // Enchant creature or planeswalker an opponent controls
At the beginning of your upkeep, enchanted permanent's controller sacrifices a nonland permanent of their choice, then that player loses 1 life.

## Fateful Discovery
{3}{U}{U} — Enchantment — mythic
Whenever an artifact you control enters, draw a card.

## Lukka, Coppercoat Outcast
{3}{R}{R} — Legendary Planeswalker — Lukka — mythic
+1: Exile the top three cards of your library. Creature cards exiled this way gain "You may cast this card from exile as long as you control a Lukka planeswalker."
−2: Exile target creature you control, then reveal cards from the top of your library until you reveal a creature card with greater mana value. Put that card onto the battlefield and the rest on the bottom of your library in a random order.
−7: Each creature you control deals damage equal to its power to each opponent.

## Tam, Observant Sequencer // Deep Sight
{2}{G}{U} // {G}{U} — Legendary Creature — Gorgon Wizard // Sorcery — 4/3 — uncommon
Landfall — Whenever a land you control enters, Tam becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // You draw a card and gain 1 life.

## Nightsquad Commando
{2}{B} — Creature — Human Soldier — 2/3 — common
When this creature enters, if you attacked this turn, create a 1/1 white Human Soldier creature token.

## Bessie, the Doctor's Roadster
{2} — Legendary Artifact — Vehicle — 3/4 — rare
Haste
Whenever Bessie attacks, another target legendary creature can't be blocked this turn.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Primalcrux
{G}{G}{G}{G}{G}{G} — Creature — Elemental — */* — rare
Trample
Chroma — This creature's power and toughness are each equal to the number of green mana symbols in the mana costs of permanents you control.

## Giant Shark
{5}{U} — Creature — Shark — 4/4 — common
This creature can't attack unless defending player controls an Island.
Whenever this creature blocks or becomes blocked by a creature that has been dealt damage this turn, this creature gets +2/+0 and gains trample until end of turn.
When you control no Islands, sacrifice this creature.

## Southern Air Temple
{3}{W} — Legendary Enchantment — Shrine — uncommon
When Southern Air Temple enters, put X +1/+1 counters on each creature you control, where X is the number of Shrines you control.
Whenever another Shrine you control enters, put a +1/+1 counter on each creature you control.

## Satoru Umezawa
{1}{U}{B} — Legendary Creature — Human Ninja — 2/4 — rare
Whenever you activate a ninjutsu ability, look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order. This ability triggers only once each turn.
Each creature card in your hand has ninjutsu {2}{U}{B}.

## Idol of the Deep King // Sovereign's Macuahuitl
{2}{R} — Artifact // Artifact — Equipment — common
Flash
When this artifact enters, it deals 2 damage to any target.
Craft with artifact {2}{R} ({2}{R}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // When this Equipment enters, attach it to target creature you control.
Equipped creature gets +2/+0.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Cackling Fiend
{2}{B}{B} — Creature — Zombie — 2/1 — common
When this creature enters, each opponent discards a card.

## Goretusk Firebeast
{5}{R} — Creature — Elemental Boar Beast — 2/2 — common
When this creature enters, it deals 4 damage to target player or planeswalker.

## Airdrop Aeronauts
{3}{W}{W} — Creature — Dwarf Scout — 4/3 — uncommon
Flying
Revolt — When this creature enters, if a permanent left the battlefield under your control this turn, you gain 5 life.

## Insist
{G} — Sorcery — rare
The next creature spell you cast this turn can't be countered.
Draw a card.

## Gatecreeper Vine
{1}{G} — Creature — Plant — 0/2 — common
Defender
When this creature enters, you may search your library for a basic land card or a Gate card, reveal it, put it into your hand, then shuffle.

## Mogg Jailer
{1}{R} — Creature — Goblin — 2/2 — uncommon
This creature can't attack if defending player controls an untapped creature with power 2 or less.

## Aurelia's Vindicator
{2}{W}{W} — Creature — Angel — 4/2 — mythic
Flying, lifelink, ward {2}
Disguise {X}{3}{W}
When this creature is turned face up, exile up to X other target creatures from the battlefield and/or creature cards from graveyards.
When this creature leaves the battlefield, return the exiled cards to their owners' hands.

## Safehold Sentry
{1}{W} — Creature — Elf Warrior — 2/2 — common
{2}{W}, {Q}: This creature gets +0/+2 until end of turn. ({Q} is the untap symbol.)

## Flying Drone
{1}{U} — Artifact Creature — Robot Scout — 1/2 — common
Flying, vigilance
{1}{U}, {T}: Draw a card, then discard a card. This ability costs {1}{U} less to activate if another creature with flying entered the battlefield under your control this turn.

## Traveling Plague
{3}{B}{B} — Enchantment — Aura — rare
Enchant creature
At the beginning of each upkeep, put a plague counter on this Aura.
Enchanted creature gets -1/-1 for each plague counter on this Aura.
When enchanted creature leaves the battlefield, that creature's controller returns this Aura from its owner's graveyard to the battlefield.

## Deafening Clarion
{1}{R}{W} — Sorcery — rare
Choose one or both —
• Deafening Clarion deals 3 damage to each creature.
• Creatures you control gain lifelink until end of turn.

## Marrow Bats
{4}{B} — Creature — Bat Skeleton — 4/1 — uncommon
Flying
Pay 4 life: Regenerate this creature.

## Just the Wind
{1}{U} — Instant — common
Return target creature to its owner's hand.
Madness {U} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Mirran Safehouse
{3} — Artifact — rare
As long as this artifact is on the battlefield, it has all activated abilities of all land cards in all graveyards.

## Krosan Wayfarer
{G} — Creature — Human Druid — 1/1 — common
Sacrifice this creature: You may put a land card from your hand onto the battlefield.

## Liege of the Axe
{3}{W} — Creature — Human Soldier — 2/3 — uncommon
Vigilance
Morph {1}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, untap it.

## Chandra's Pyrohelix
{1}{R} — Instant — common
Chandra's Pyrohelix deals 2 damage divided as you choose among one or two targets.

## Fell Flagship
{3} — Artifact — Vehicle — 3/3 — rare
Pirates you control get +1/+0.
Whenever this Vehicle deals combat damage to a player, that player discards a card.
Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

## Elegant Edgecrafters
{4}{G}{G} — Creature — Elf Artificer — 3/4 — uncommon
This creature can't be blocked by creatures with power 2 or less.
Fabricate 2 (When this creature enters, put two +1/+1 counters on it or create two 1/1 colorless Servo artifact creature tokens.)

## The Thirteenth Doctor
{1}{G}{U} — Legendary Creature — Time Lord Doctor — 2/2 — mythic
Paradox — Whenever you cast a spell from anywhere other than your hand, put a +1/+1 counter on target creature.
Team TARDIS — At the beginning of your end step, untap each creature you control with a counter on it.

## Lich's Duel Mastery
{3}{B}{B}{B} — Legendary Enchantment — rare
Hexproof
When Lich's Duel Mastery enters the battlefield, exile the top five cards of your library face down as shields.
If you would lose life, instead put one of your shields into your hand. If you can't, sacrifice Lich's Duel Mastery.
When Lich's Duel Mastery leaves the battlefield, you lose the game.

## Nasty End
{1}{B} — Instant — common
As an additional cost to cast this spell, sacrifice a creature.
Draw two cards. If the sacrificed creature was legendary, draw three cards instead.

## Druid of Purification
{3}{G} — Creature — Human Druid — 2/3 — rare
When this creature enters, starting with you, each player may choose an artifact or enchantment you don't control. Destroy each permanent chosen this way.

## Ticked Off
{1}{R} — Sorcery — common
Target creature gains double strike until end of turn. (It deals both first-strike and regular combat damage.)

## Koilos Roc
{4}{U} — Creature — Bird — 3/3 — common
Flash
Flying
When this creature enters, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

## Mana Web
{3} — Artifact — rare
Whenever a land an opponent controls is tapped for mana, tap all lands that player controls that could produce any type of mana that land could produce.

## Reef Pirates
{1}{U}{U} — Creature — Zombie Pirate — 2/2 — common
Whenever this creature deals damage to an opponent, that player mills a card.

## Blue Mana Battery
{4} — Artifact — rare
{2}, {T}: Put a charge counter on this artifact.
{T}, Remove any number of charge counters from this artifact: Add {U}, then add an additional {U} for each charge counter removed this way.

## Tarmogoyf Nest
{2}{G} — Kindred Enchantment — Lhurgoyf Aura — rare
Enchant land
Enchanted land has "{1}{G}, {T}: Create a Tarmogoyf token." (It's a {1}{G} Lhurgoyf creature with "Tarmogoyf's power is equal to the number of card types among cards in all graveyards and its toughness is equal to that number plus 1.")

## Intrepid Trufflesnout // Go Hog Wild
{1}{G} // {1}{G} — Creature — Boar // Instant — Adventure — 3/1 — uncommon
Whenever this creature attacks alone, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.") // Target creature gets +2/+2 until end of turn. (Then exile this card. You may cast the creature later from exile.)

## Johann's Stopgap
{3}{U} — Sorcery — common
Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
This spell costs {2} less to cast if it's bargained.
Return target nonland permanent to its owner's hand. Draw a card.

## Mishra's Command
{X}{R} — Sorcery — rare
Choose two —
• Choose target player. They may discard up to X cards. Then they draw a card for each card discarded this way.
• This spell deals X damage to target creature.
• This spell deals X damage to target planeswalker.
• Target creature gets +X/+0 and gains haste until end of turn.

## Hag Hedge-Mage
{2}{B/G} — Creature — Hag Shaman — 2/2 — uncommon
When this creature enters, if you control two or more Swamps, you may have target player discard a card.
When this creature enters, if you control two or more Forests, you may put target card from your graveyard on top of your library.

## Nuka-Cola Vending Machine
{3} — Artifact — rare
{1}, {T}: Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Whenever you sacrifice a Food, create a tapped Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Glorious Protector
{2}{W}{W} — Creature — Angel Cleric — 3/4 — rare
Flash
Flying
When this creature enters, you may exile any number of non-Angel creatures you control until this creature leaves the battlefield.
Foretell {2}{W}

## Kellan, Inquisitive Prodigy // Tail the Suspect
{2}{G}{U} // {G}{U} — Legendary Creature — Human Faerie Detective // Sorcery — Adventure — 3/4 — rare
Flying, vigilance
Whenever Kellan attacks, destroy up to one target artifact. If you controlled that permanent, draw a card. // Investigate. You may play an additional land this turn. (Then exile this card. You may cast the creature later from exile.)

## Djeru and Hazoret
{2}{R}{R}{W} — Legendary Creature — Human God — 5/4 — rare
As long as you have one or fewer cards in hand, Djeru and Hazoret has vigilance and haste.
Whenever Djeru and Hazoret attacks, look at the top six cards of your library. You may exile a legendary creature card from among them. Put the rest on the bottom of your library in a random order. Until end of turn, you may cast the exiled card without paying its mana cost.

## Ascent of the Worthy
{1}{W}{B} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Choose a creature you control. Until your next turn, all damage that would be dealt to creatures you control is dealt to that creature instead.
III — Return target creature card from your graveyard to the battlefield with a flying counter on it. That creature is an Angel Warrior in addition to its other types.

## Dromoka's Gift
{4}{G} — Instant — uncommon
Bolster 4. (Choose a creature with the least toughness among creatures you control and put four +1/+1 counters on it.)

## Serpent Skin
{2}{G} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature gets +1/+1.
{G}: Regenerate enchanted creature.

## Wu Scout
{1}{U} — Creature — Human Soldier Scout — 1/1 — common
Horsemanship (This creature can't be blocked except by creatures with horsemanship.)
When this creature enters, look at target opponent's hand.

## Etched Champion
{3} — Artifact Creature — Soldier — 2/2 — rare
Metalcraft — This creature has protection from each color as long as you control three or more artifacts.

## Niambi, Esteemed Speaker
{W}{U} — Legendary Creature — Human Cleric — 2/1 — rare
Flash
When Niambi enters, you may return another target creature you control to its owner's hand. If you do, you gain life equal to that creature's mana value.
{1}{W}{U}, {T}, Discard a legendary card: Draw two cards.

## Superior Foes of Spider-Man
{2}{R} — Creature — Human Rogue Villain — 3/3 — uncommon
Trample
Whenever you cast a spell with mana value 4 or greater, you may exile the top card of your library. If you do, you may play that card until you exile another card with this creature.

## Planar Portal
{6} — Artifact — rare
{6}, {T}: Search your library for a card, put that card into your hand, then shuffle.

## Spicy Oatmeal Pizza
{2}{R} — Artifact — Food — uncommon
When this artifact enters, it deals 4 damage to any target and 3 damage to you.
{2}, {T}, Sacrifice this artifact: You gain 3 life.

## Deconstruct
{2}{G} — Sorcery — common
Destroy target artifact. Add {G}{G}{G}.

## Benalish Marshal
{W}{W}{W} — Creature — Human Knight — 3/3 — rare
Other creatures you control get +1/+1.

## Mythos of Nethroi
{2}{B} — Instant — rare
Destroy target nonland permanent if it's a creature or if {G}{W} was spent to cast this spell.

## Snarling Warg
{3}{B} — Creature — Wolf — 3/4 — common
Menace (This creature can't be blocked except by two or more creatures.)
As long as you control a Goblin or Orc, this creature gets +1/+0.

## Displacement Wave
{X}{U}{U} — Sorcery — rare
Return all nonland permanents with mana value X or less to their owners' hands.

## Banishing Knack
{U} — Instant — common
Until end of turn, target creature gains "{T}: Return target nonland permanent to its owner's hand."

## Cutthroat Negotiator
{2}{U}{R} — Creature — Orc Pirate — 4/3 — rare
Parley — Whenever this creature attacks, each player reveals the top card of their library. For each nonland card revealed this way, you create a tapped Treasure token. Then each player draws a card.

## Mercenary Knight
{2}{B} — Creature — Human Mercenary Knight — 4/4 — rare
When this creature enters, sacrifice it unless you discard a creature card.

## Enormous Energy Blade
{2}{B} — Artifact — Equipment — uncommon
Equipped creature gets +4/+0.
Whenever this Equipment becomes attached to a creature, tap that creature.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Shadowblood Egg
{1} — Artifact — uncommon
{2}, {T}, Sacrifice this artifact: Add {B}{R}. Draw a card. (Activate only as an instant.)

## Natural Affinity
{2}{G} — Instant — rare
All lands become 2/2 creatures until end of turn. They're still lands.

## Mathas, Fiend Seeker
{R}{W}{B} — Legendary Creature — Vampire — 3/3 — rare
Menace
At the beginning of your end step, put a bounty counter on target creature an opponent controls. For as long as that creature has a bounty counter on it, it has "When this creature dies, each opponent draws a card and gains 2 life."

## Rapid Augmenter
{1}{U}{R} — Creature — Otter Artificer — 1/3 — rare
Haste
Whenever another creature you control with base power 1 enters, it gains haste until end of turn.
Whenever another creature you control enters, if it wasn't cast, put a +1/+1 counter on this creature and this creature can't be blocked this turn.

## Elite Guardmage
{2}{W}{U} — Creature — Human Wizard — 2/3 — uncommon
Flying
When this creature enters, you gain 3 life and draw a card.

## Venarian Gold
{X}{U}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, tap enchanted creature and put X sleep counters on it.
Enchanted creature doesn't untap during its controller's untap step if it has a sleep counter on it.
At the beginning of the upkeep of enchanted creature's controller, remove a sleep counter from that creature.

## Voracious Hatchling
{3}{W/B} — Creature — Elemental — 6/6 — uncommon
Lifelink
This creature enters with four -1/-1 counters on it.
Whenever you cast a white spell, remove a -1/-1 counter from this creature.
Whenever you cast a black spell, remove a -1/-1 counter from this creature.

## Beacon of Immortality
{5}{W} — Instant — rare
Double target player's life total. Shuffle Beacon of Immortality into its owner's library.

## Finale of Glory
{X}{W}{W} — Sorcery — mythic
Create X 2/2 white Soldier creature tokens with vigilance. If X is 10 or more, also create X 4/4 white Angel creature tokens with flying and vigilance.

## Rust-Shield Rampager
{3}{G} — Creature — Raccoon Warrior — 4/4 — common
Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
This creature can't be blocked by creatures with power 2 or less.

## The Falcon, Sam Wilson
{4}{W} — Legendary Creature — Human Hero — 3/3 — uncommon
Flying (This creature can't be blocked except by creatures with flying or reach.)
When The Falcon enters, put a +1/+1 counter on each other creature you control.

## Hookblade Veteran
{U} — Creature — Human Assassin — 1/2 — common
During your turn, this creature has flying. (It can't be blocked except by creatures with flying or reach.)

## Spineseeker Centipede
{2}{G} — Creature — Insect — 2/1 — common
When this creature enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
Delirium — This creature gets +1/+2 and has vigilance as long as there are four or more card types among cards in your graveyard.

## Kyoshi Battle Fan
{2} — Artifact — Equipment — common
When this Equipment enters, create a 1/1 white Ally creature token, then attach this Equipment to it.
Equipped creature gets +1/+0.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Toil to Renown
{1}{G} — Sorcery — common
You gain 1 life for each tapped artifact, creature, and land you control.

## Galvanize
{1}{R} — Instant — common
Galvanize deals 3 damage to target creature. If you've drawn two or more cards this turn, Galvanize deals 5 damage to that creature instead.

## Wild Slash
{R} — Instant — uncommon
Ferocious — If you control a creature with power 4 or greater, damage can't be prevented this turn.
Wild Slash deals 2 damage to any target.

## Eidolon of Blossoms
{2}{G}{G} — Enchantment Creature — Spirit — 2/2 — rare
Constellation — Whenever this creature or another enchantment you control enters, draw a card.

## Eerie Procession
{2}{U} — Sorcery — Arcane — uncommon
Search your library for an Arcane card, reveal that card, put it into your hand, then shuffle.

## Embrace Oblivion
{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice an artifact or creature.
Destroy target creature or Spacecraft.

## Atraxi Warden
{4}{W}{W} — Creature — Alien Eye — 6/6 — uncommon
Flying
When this creature enters, exile up to one target tapped creature.
Suspend 5—{1}{W} (Rather than cast this card from your hand, you may pay {1}{W} and exile it with five time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)

## The Rise of Sozin // Fire Lord Sozin
{4}{B}{B} — Enchantment — Saga // Legendary Creature — Human Noble — mythic
(As this Saga enters and after your draw step, add a lore counter.)
I — Destroy all creatures.
II — Choose a card name. Search target opponent's graveyard, hand, and library for up to four cards with that name and exile them. Then that player shuffles.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Menace, firebending 3 (Whenever this creature attacks, add {R}{R}{R}. This mana lasts until end of combat.)
Whenever Fire Lord Sozin deals combat damage to a player, you may pay {X}. When you do, put any number of target creature cards with total mana value X or less from that player's graveyard onto the battlefield under your control.

## Viashino Pyromancer
{1}{R} — Creature — Lizard Wizard — 2/1 — common
When this creature enters, it deals 2 damage to target player or planeswalker.

## Cavern Crawler
{2}{R} — Creature — Insect — 0/3 — common
Mountainwalk (This creature can't be blocked as long as defending player controls a Mountain.)
{R}: This creature gets +1/-1 until end of turn.

## Aether Swooper
{1}{U} — Creature — Vedalken Artificer — 1/2 — common
Flying
When this creature enters, you get {E}{E} (two energy counters).
Whenever this creature attacks, you may pay {E}{E}. If you do, create a 1/1 colorless Servo artifact creature token.

## Redeem
{1}{W} — Instant — common
Prevent all damage that would be dealt this turn to up to two target creatures.

## Plague Rats
{2}{B} — Creature — Rat — */* — common
Plague Rats's power and toughness are each equal to the number of creatures named Plague Rats on the battlefield.

## Coral Barrier
{2}{U} — Creature — Wall — 1/3 — common
Defender (This creature can't attack.)
When this creature enters, create a 1/1 blue Squid creature token with islandwalk. (It can't be blocked as long as defending player controls an Island.)

## Signal Pest
{1} — Artifact Creature — Pest — 0/1 — uncommon
Battle cry (Whenever this creature attacks, each other attacking creature gets +1/+0 until end of turn.)
This creature can't be blocked except by creatures with flying or reach.

## Studious First-Year // Rampant Growth
{G} // {1}{G} — Creature — Bear Wizard // Sorcery — 1/1 — common
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

## Hobgoblin Bandit Lord
{1}{R}{R} — Creature — Goblin Rogue — 2/3 — rare
Other Goblins you control get +1/+1.
{R}, {T}: This creature deals damage equal to the number of Goblins that entered the battlefield under your control this turn to any target.

## Chakram Slinger
{4}{R} — Creature — Human Warrior — 2/4 — uncommon
Partner with Chakram Retriever (When this creature enters, target player may put Chakram Retriever into their hand from their library, then shuffle.)
{R}, {T}: This creature deals 2 damage to target player or planeswalker.

## Action News Crew
{1}{W} — Creature — Human Citizen — 2/2 — common
Vigilance
Channel — {6}, Discard this card: Put a +1/+1 counter on each creature you control. Draw a card.

## Liliana's Scrounger
{2}{B} — Creature — Human Wizard — 3/2 — uncommon
At the beginning of each end step, if a creature died this turn, you may put a loyalty counter on a Liliana planeswalker you control.

## Joo Dee, One of Many
{1}{B} — Creature — Human Advisor — 2/2 — uncommon
{B}, {T}: Surveil 1. Create a token that's a copy of this creature, then sacrifice an artifact or creature. Activate only as a sorcery. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)

## Fire Magic
{R} — Instant — uncommon
Tiered (Choose one additional cost.)
• Fire — {0} — Fire Magic deals 1 damage to each creature.
• Fira — {2} — Fire Magic deals 2 damage to each creature.
• Firaga — {5} — Fire Magic deals 3 damage to each creature.

## Skullbriar, the Walking Grave
{B}{G} — Legendary Creature — Zombie Elemental — 1/1 — rare
Haste
Whenever Skullbriar deals combat damage to a player, put a +1/+1 counter on it.
Counters remain on Skullbriar as it moves to any zone other than a player's hand or library.

## Growth Spiral
{G}{U} — Instant — common
Draw a card. You may put a land card from your hand onto the battlefield.

## Need for Speed
{R} — Enchantment — rare
Sacrifice a land: Target creature gains haste until end of turn.

## Prakhata Pillar-Bug
{3} — Artifact Creature — Insect — 2/3 — common
{B}: This creature gains lifelink until end of turn. (Damage dealt by this creature also causes you to gain that much life.)

## Blackmail
{B} — Sorcery — uncommon
Target player reveals three cards from their hand and you choose one of them. That player discards that card.

## Ghosts of the Innocent
{5}{W}{W} — Creature — Spirit — 4/5 — rare
If a source would deal damage to a permanent or player, it deals half that damage, rounded down, to that permanent or player instead.

## Might of the Ancestors
{2}{W} — Enchantment — uncommon
At the beginning of combat on your turn, target creature you control gets +2/+0 and gains vigilance until end of turn.

## Blur of Blades
{1}{R} — Instant — common
Put a -1/-1 counter on target creature. Blur of Blades deals 2 damage to that creature's controller.

## Banner of Kinship
{5} — Artifact — rare
As this artifact enters, choose a creature type. This artifact enters with a fellowship counter on it for each creature you control of the chosen type.
Creatures you control of the chosen type get +1/+1 for each fellowship counter on this artifact.

## Rhonas's Monument
{3} — Legendary Artifact — uncommon
Green creature spells you cast cost {1} less to cast.
Whenever you cast a creature spell, target creature you control gets +2/+2 and gains trample until end of turn.

## Hoverguard Observer
{2}{U}{U} — Creature — Drone — 3/3 — uncommon
Flying
This creature can block only creatures with flying.

## Searing Light
{W} — Instant — common
Destroy target attacking or blocking creature with power 2 or less.

## Mortal Wound
{G} — Enchantment — Aura — common
Enchant creature
When enchanted creature is dealt damage, destroy it.

## Inkshape Demonstrator
{3}{W} — Creature — Elephant Cleric — 3/4 — uncommon
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, this creature gets +1/+0 and gains lifelink until end of turn.

## Airship Engine Room
(no cost) — Land — common
This land enters tapped.
{T}: Add {U} or {R}.
{4}, {T}, Sacrifice this land: Draw a card.

## Embalmed Ascendant
{1}{W}{B} — Creature — Zombie — 1/2 — uncommon
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
When this creature enters, create a 2/2 black Zombie creature token.
Max speed — Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.

## Watcher Sliver
{3}{W} — Creature — Sliver — 2/2 — common
All Sliver creatures get +0/+2.

## Restoration Angel
{3}{W} — Creature — Angel — 3/4 — rare
Flash
Flying
When this creature enters, you may exile target non-Angel creature you control, then return that card to the battlefield under your control.

## Automated Warfare System
{2}{B} — Artifact Creature — Construct — 2/2 — common
Flying
Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, draw a card.

## Wishing Well
{3}{U} — Artifact — rare
{T}: Put a coin counter on this artifact. When you do, you may cast target instant or sorcery card with mana value equal to the number of coin counters on this artifact from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead. Activate only as a sorcery.

## Eager Trufflesnout
{2}{G} — Creature — Boar — 4/2 — uncommon
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
Whenever this creature deals combat damage to a player, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Prosper, Tome-Bound
{2}{B}{R} — Legendary Creature — Tiefling Warlock — 1/4 — mythic
Deathtouch
Mystic Arcanum — At the beginning of your end step, exile the top card of your library. Until the end of your next turn, you may play that card.
Pact Boon — Whenever you play a card from exile, create a Treasure token.

## Archon of Sun's Grace
{2}{W}{W} — Creature — Archon — 3/4 — rare
Flying
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
Pegasus creatures you control have lifelink.
Constellation — Whenever an enchantment you control enters, create a 2/2 white Pegasus creature token with flying.

## Arcanum Things
{1}{W} — Artifact — Equipment — rare
Equipped creature has flying.
Equip {2}
Equipment swap {2}{W} ({2}{W}: Exchange this Equipment with an Equipment card in your hand. If this Equipment was attached to a creature, attach the new Equipment to that creature.)

## The Clone Saga
{3}{U} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Surveil 3.
II — When you next cast a creature spell this turn, copy it, except the copy isn't legendary.
III — Choose a card name. Whenever a creature with the chosen name deals combat damage to a player this turn, draw a card.

## Colossal Skyturtle
{4}{G}{G}{U} — Enchantment Creature — Turtle — 6/5 — uncommon
Flying, ward {2}
Channel — {2}{G}, Discard this card: Return target card from your graveyard to your hand.
Channel — {1}{U}, Discard this card: Return target creature to its owner's hand.

## Phytotitan
{4}{G}{G} — Creature — Plant Elemental — 7/2 — rare
When this creature dies, return it to the battlefield tapped under its owner's control at the beginning of their next upkeep.

## Guidelight Pathmaker
{4}{W}{U} — Artifact — Vehicle — 6/5 — uncommon
Vigilance
When this Vehicle enters, you may search your library for an artifact card and reveal it. Put it onto the battlefield if its mana value is 2 or less. Otherwise, put it into your hand. If you search your library this way, shuffle.
Crew 2

## Runed Arch
{3} — Artifact — rare
This artifact enters tapped.
{X}, {T}, Sacrifice this artifact: X target creatures with power 2 or less can't be blocked this turn.

## Imperial Seal
{B} — Sorcery — mythic
Search your library for a card, then shuffle and put that card on top. You lose 2 life.

## Markov Waltzer
{2}{R}{W} — Creature — Vampire — 1/3 — uncommon
Flying, haste
At the beginning of combat on your turn, up to two target creatures you control each get +1/+0 until end of turn.

## Oji, the Exquisite Blade
{2}{W}{U} — Legendary Creature — Human Monk — 2/3 — uncommon
When Oji enters, you gain 2 life and scry 2.
Whenever you cast your second spell each turn, exile up to one target creature you control, then return it to the battlefield under its owner's control.

## Flourishing Fox
{W} — Creature — Fox — 1/1 — uncommon
Whenever you cycle another card, put a +1/+1 counter on this creature.
Cycling {1} ({1}, Discard this card: Draw a card.)

## Graypelt Hunter
{3}{G} — Creature — Human Warrior Ally — 2/2 — common
Trample
Whenever this creature or another Ally you control enters, you may put a +1/+1 counter on this creature.

## Lwaxana Troi, Charming Guest
{1}{R} — Legendary Creature — Betazoid Advisor — 2/2 — rare
You may choose not to untap Lwaxana Troi during your untap step.
{2}, {T}: Choose another target creature you control. For as long as Lwaxana Troi remains tapped, if a triggered ability of that creature triggers, that ability triggers an additional time.

## Chandra, Awakened Inferno
{4}{R}{R} — Legendary Planeswalker — Chandra — mythic
This spell can't be countered.
+2: Each opponent gets an emblem with "At the beginning of your upkeep, this emblem deals 1 damage to you."
−3: Chandra deals 3 damage to each non-Elemental creature.
−X: Chandra deals X damage to target creature or planeswalker. If a permanent dealt damage this way would die this turn, exile it instead.

## Stroke of Midnight
{2}{W} — Instant — uncommon
Destroy target nonland permanent. Its controller creates a 1/1 white Human creature token.

## Wake the Dead
{X}{B}{B} — Instant — rare
Cast this spell only during combat on an opponent's turn.
Return X target creature cards from your graveyard to the battlefield. Sacrifice those creatures at the beginning of the next end step.

## Rocketeer Boostbuggy
{R}{G} — Artifact — Vehicle — 3/2 — uncommon
Whenever this Vehicle attacks, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Exhaust — {3}: This Vehicle becomes an artifact creature. Put a +1/+1 counter on it. (Activate each exhaust ability only once.)
Crew 1

## Starnheim Unleashed
{2}{W}{W} — Sorcery — mythic
Create a 4/4 white Angel Warrior creature token with flying and vigilance. If this spell was foretold, create X of those tokens instead.
Foretell {X}{X}{W} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Verrak, Warped Sengir
{1}{W}{B} — Legendary Creature — Vampire — 2/2 — rare
Flying, deathtouch, lifelink
Whenever you activate an ability that isn't a mana ability, if life was paid to activate it, you may pay that much life again. If you do, copy that ability. You may choose new targets for the copy.

## Nezumi Bladeblesser
{2}{B} — Creature — Rat Samurai — 3/2 — common
This creature has deathtouch as long as you control an artifact.
This creature has menace as long as you control an enchantment. (It can't be blocked except by two or more creatures.)

## Withstand Death
{G} — Instant — common
Target creature gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it. If its toughness is 0 or less, it still dies.)

## Skyshroud Poacher
{2}{G}{G} — Creature — Human Rebel — 2/2 — rare
{3}, {T}: Search your library for an Elf permanent card, put it onto the battlefield, then shuffle.

## Fleshless Gladiator
{1}{B} — Creature — Phyrexian Skeleton — 2/2 — common
Corrupted — {2}{B}: Return this card from your graveyard to the battlefield tapped. You lose 1 life. Activate only if an opponent has three or more poison counters.

## Treva's Ruins
(no cost) — Land — Lair — uncommon
When this land enters, sacrifice it unless you return a non-Lair land you control to its owner's hand.
{T}: Add {G}, {W}, or {U}.

## Diligent Farmhand
{G} — Creature — Human Druid — 1/1 — common
{1}{G}, Sacrifice this creature: Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.
If this card is in a graveyard, effects from spells named Muscle Burst count it as a card named Muscle Burst.

## Hunted Horror
{B}{B} — Creature — Horror — 7/7 — rare
Trample
When this creature enters, target opponent creates two 3/3 green Centaur creature tokens with protection from black.

## Reclamation Specialist
{2}{B} — Artifact Creature — Borg — 2/2 — rare
{1}, Sacrifice an artifact creature: Draw a card.

## Sibling Rivalry
{3}{R} — Sorcery — common
Gain control of target artifact or creature until end of turn. Untap it. It gains haste until end of turn. Create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

## Phyrexian Swarmlord
{4}{G}{G} — Creature — Phyrexian Insect Horror — 4/4 — rare
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
At the beginning of your upkeep, create a 1/1 green Phyrexian Insect creature token with infect for each poison counter your opponents have.

## Knucklebone Witch
{B} — Creature — Goblin Shaman — 1/1 — rare
Whenever a Goblin you control is put into a graveyard from the battlefield, you may put a +1/+1 counter on this creature.

## Social Snub
{1}{W}{B} — Sorcery — uncommon
When you cast this spell while you control a creature, you may copy this spell.
Each player sacrifices a creature of their choice. Each opponent loses 1 life and you gain 1 life.

## Locket of Yesterdays
{1} — Artifact — uncommon
Spells you cast cost {1} less to cast for each card with the same name as that spell in your graveyard.

## Aminatou, Veil Piercer
{1}{W}{U}{B} — Legendary Creature — Human Wizard — 2/4 — mythic
At the beginning of your upkeep, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
Each enchantment card in your hand has miracle. Its miracle cost is equal to its mana cost reduced by {4}. (You may cast a card for its miracle cost when you draw it if it's the first card you drew this turn.)

## Thorntooth Witch
{5}{B} — Creature — Treefolk Shaman — 3/4 — uncommon
Whenever you cast a Treefolk spell, you may have target creature get +3/-3 until end of turn.

## Bringer of the Green Dawn
{7}{G}{G} — Creature — Bringer — 5/5 — rare
You may pay {W}{U}{B}{R}{G} rather than pay this spell's mana cost.
Trample
At the beginning of your upkeep, you may create a 3/3 green Beast creature token.

## Angelic Arbiter
{5}{W}{W} — Creature — Angel — 5/6 — rare
Flying
Each opponent who cast a spell this turn can't attack with creatures.
Each opponent who attacked with a creature this turn can't cast spells.

## Selfless Exorcist
{3}{W}{W} — Creature — Human Cleric — 3/4 — rare
{T}: Exile target creature card from a graveyard. That card deals damage equal to its power to this creature.

## Deathless Pilot
{1}{B} — Creature — Zombie Pilot — 2/2 — common
This creature saddles Mounts and crews Vehicles as though its power were 2 greater.
{3}{B}: Return this card from your graveyard to your hand.

## Squire's Lightblade
{W} — Artifact — Equipment — common
Flash
When this Equipment enters, attach it to target creature you control. That creature gains first strike until end of turn.
Equipped creature gets +1/+0.
Equip {3}

## Faerie Tauntings
{2}{B} — Kindred Enchantment — Faerie — uncommon
Whenever you cast a spell during an opponent's turn, you may have each opponent lose 1 life.

## Rowan, Fearless Sparkmage
{3}{R}{R} — Legendary Planeswalker — Rowan — mythic
+1: Up to one target creature gets +3/+0 and gains first strike until end of turn.
−2: Rowan deals 1 damage to each of up to two target creatures. Those creatures can't block this turn.
−9: Gain control of all creatures until end of turn. Untap them. They gain haste until end of turn.

## Nightveil Sprite
{1}{U} — Creature — Faerie Rogue — 1/2 — uncommon
Flying
Whenever this creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Flurry of Wings
{G}{W}{U} — Instant — uncommon
Create X 1/1 white Bird Soldier creature tokens with flying, where X is the number of attacking creatures.

## Bull Rush
{R} — Instant — common
Target creature gets +2/+0 until end of turn.

## Countersculpt
{U}{U} — Instant — uncommon
As an additional cost to cast this spell, behold a Jace or pay {1}. (To behold a Jace, choose a Jace you control or reveal a Jace card from your hand.)
Counter target spell. Empower Jace 1. (Put a loyalty counter on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

## Ant Queen
{3}{G}{G} — Creature — Insect — 5/5 — rare
{1}{G}: Create a 1/1 green Insect creature token.

## Arni, Humble Scribe
{2}{U} — Legendary Creature — Human Wizard — 3/2 — uncommon
Whenever another nontoken creature you control enters, untap Arni.
{T}: Draw a card, then discard a card.

## Relic Vial
{3} — Artifact — uncommon
{2}, {T}, Sacrifice a creature: Draw a card.
As long as you control a Cleric, this artifact has "Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life."

## Glade Watcher
{1}{G} — Creature — Elemental — 3/3 — common
Defender
Formidable — {G}: This creature can attack this turn as though it didn't have defender. Activate only if creatures you control have total power 8 or greater.

## Traverse the Ulvenwald
{G} — Sorcery — rare
Search your library for a basic land card, reveal it, put it into your hand, then shuffle.
Delirium — If there are four or more card types among cards in your graveyard, instead search your library for a creature or land card, reveal it, put it into your hand, then shuffle.

## Sanar, Innovative First-Year
{2}{U/R}{U/R} — Legendary Creature — Goblin Sorcerer — 2/4 — rare
Vivid — At the beginning of your first main phase, reveal cards from the top of your library until you reveal X nonland cards, where X is the number of colors among permanents you control. For each of those colors, you may exile a card of that color from among the revealed cards. Then shuffle. You may cast the exiled cards this turn.

## Dire Fleet Neckbreaker
{2}{B}{R} — Creature — Orc Pirate — 3/2 — uncommon
Attacking Pirates you control get +2/+0.

## Dwarven Landslide
{3}{R} — Sorcery — common
Kicker—{2}{R}, Sacrifice a land. (You may pay {2}{R} and sacrifice a land in addition to any other costs as you cast this spell.)
Destroy target land. If this spell was kicked, destroy another target land.

## Swans of Bryn Argoll
{2}{W/U}{W/U} — Creature — Bird Spirit — 4/3 — rare
Flying
If a source would deal damage to this creature, prevent that damage. The source's controller draws cards equal to the damage prevented this way.

## Pym Particles
{U} — Sorcery — uncommon
Target creature gains vigilance until end of turn and can't be blocked this turn.
Draw a card.

## Clackbridge Troll
{3}{B}{B} — Creature — Troll — 8/8 — rare
Trample, haste
When this creature enters, target opponent creates three 0/1 white Goat creature tokens.
At the beginning of combat on your turn, any opponent may sacrifice a creature of their choice. If a player does, tap this creature, you gain 3 life, and you draw a card.

## Samut, Tyrant Smasher
{2}{R/G}{R/G} — Legendary Planeswalker — Samut — uncommon
Creatures you control have haste.
−1: Target creature gets +2/+1 and gains haste until end of turn. Scry 1.

## Giggling Skitterspike
{4} — Artifact Creature — Toy — 1/1 — rare
Indestructible
Whenever this creature attacks, blocks, or becomes the target of a spell, it deals damage equal to its power to each opponent.
{5}: Monstrosity 5. (If this creature isn't monstrous, put five +1/+1 counters on it and it becomes monstrous.)

## Queen Brahne
{2}{R} — Legendary Creature — Human Noble — 2/1 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever Queen Brahne attacks, create a 0/1 black Wizard creature token with "Whenever you cast a noncreature spell, this token deals 1 damage to each opponent."

## Thought Hemorrhage
{2}{B}{R} — Sorcery — rare
Choose a nonland card name. Target player reveals their hand. Thought Hemorrhage deals 3 damage to that player for each card with the chosen name revealed this way. Search that player's graveyard, hand, and library for all cards with that name and exile them. Then that player shuffles.

## Soul's Grace
{1}{W} — Instant — common
You gain life equal to target creature's power.

## Brass Knuckles
{4} — Artifact — Equipment — common
When you cast this spell, copy it. (The copy becomes a token.)
Equipped creature has double strike as long as two or more Equipment are attached to it.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Ogre Savant
{4}{R} — Creature — Ogre Wizard — 3/2 — common
When this creature enters, if {U} was spent to cast it, return target creature to its owner's hand.

## Transdimensional Bovine
{2}{G} — Creature — Ox Avatar — 0/4 — rare
Flying
{T}: Add two mana of any one color.

## Luxurious Libation
{X}{G} — Instant — uncommon
Target creature gets +X/+X until end of turn. Create a 1/1 green and white Citizen creature token.

## Bilbo's Deadly Slice
{1}{B}{B} — Instant — common
Destroy target creature.

## Paramecia Coloniex
{1}{B} — Creature — Zombie Worm — 2/2 — uncommon
When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
When this creature dies, you may exile it. When you do, put target creature card from your graveyard on top of your library.

## Aettir and Priwen
{6} — Legendary Artifact — Equipment — mythic
Equipped creature has base power and toughness X/X, where X is your life total.
Equip {5}

## Mana Cylix
{1} — Artifact — common
{1}, {T}: Add one mana of any color.

## Glava, Five-Advents Mage
{5}{G}{G} — Legendary Creature — Human Wizard — 5/5 — rare
Whenever you cast a permanent spell with {X} in its mana cost or activate an ability with {X} in its activation cost that isn't a mana ability, you may have the value of X become 5. Do this only once each turn.

## Tethered Griffin
{W} — Creature — Griffin — 2/3 — rare
Flying
When you control no enchantments, sacrifice this creature.

## +2 Mace
{1}{W} — Artifact — Equipment — common
Equipped creature gets +2/+2.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Loch Dragon
{U/R}{U/R}{U/R}{U/R} — Creature — Dragon — 3/2 — uncommon
Flying
Whenever this creature enters or attacks, you may discard a card. If you do, draw a card.

## Leyline of the Guildpact
{G/W}{G/U}{B/G}{R/G} — Enchantment — rare
If this card is in your opening hand, you may begin the game with it on the battlefield.
Each nonland permanent you control is all colors.
Lands you control are every basic land type in addition to their other types.

## Adventurer's Airship
{3} — Artifact — Vehicle — 3/2 — common
Flying
Whenever this Vehicle attacks, draw a card, then discard a card.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Raze to the Ground
{2}{R} — Sorcery — common
This spell can't be countered.
Destroy target artifact. If its mana value was 1 or less, draw a card.

## Khalni Heart Expedition
{1}{G} — Enchantment — common
Landfall — Whenever a land you control enters, you may put a quest counter on this enchantment.
Remove three quest counters from this enchantment and sacrifice it: Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

## Peregrine Drake
{4}{U} — Creature — Drake — 2/3 — common
Flying
When this creature enters, untap up to five lands.

## Briar Hydra
{5}{G} — Creature — Plant Hydra — 6/6 — rare
Trample
Domain — Whenever this creature deals combat damage to a player, put X +1/+1 counters on target creature you control, where X is the number of basic land types among lands you control.

## Kastral, the Windcrested
{3}{W}{U} — Legendary Creature — Bird Scout — 4/5 — rare
Flying
Whenever one or more Birds you control deal combat damage to a player, choose one —
• You may put a Bird creature card from your hand or graveyard onto the battlefield with a finality counter on it.
• Put a +1/+1 counter on each Bird you control.
• Draw a card.

## Conclave Cavalier
{G}{G}{W}{W} — Creature — Centaur Knight — 4/4 — uncommon
Vigilance
When this creature dies, create two 2/2 green and white Elf Knight creature tokens with vigilance.

## Drogskol Captain
{1}{W}{U} — Creature — Spirit Soldier — 2/2 — uncommon
Flying
Other Spirit creatures you control get +1/+1 and have hexproof. (They can't be the targets of spells or abilities your opponents control.)

## Ultima Weapon
{7} — Legendary Artifact — Equipment — rare
Whenever equipped creature attacks, destroy target creature an opponent controls.
Equipped creature gets +7/+7.
Equip {7}

## Stone-Giant of High Pass
{5}{R}{R} — Creature — Giant — 7/7 — rare
Whenever this creature enters or attacks, create a 3/1 colorless Wall artifact creature token with defender named Stone Boulder.
{2}{R}, Sacrifice an artifact: This creature deals 4 damage to any target.

## Glamer Gifter
{1}{U} — Creature — Faerie Wizard — 1/2 — uncommon
Flash
Flying
When this creature enters, choose up to one other target creature. Until end of turn, that creature has base power and toughness 4/4 and gains all creature types.

## Perilous Voyage
{1}{U} — Instant — uncommon
Return target nonland permanent you don't control to its owner's hand. If its mana value was 2 or less, scry 2.

## Cosmic Intervention
{3}{W} — Instant — rare
If a permanent you control would be put into a graveyard from the battlefield this turn, exile it instead. Return it to the battlefield under its owner's control at the beginning of the next end step.
Foretell {1}{W} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Wildwood Escort
{4}{G} — Creature — Elf Warrior — 3/3 — common
When this creature enters, return target creature or battle card from your graveyard to your hand.
If this creature would die, exile it instead.

## Heated Argument
{4}{R} — Instant — common
Heated Argument deals 6 damage to target creature. You may exile a card from your graveyard. If you do, Heated Argument also deals 2 damage to that creature's controller.

## Shattering Pulse
{1}{R} — Instant — common
Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
Destroy target artifact.

## Ace's Baseball Bat
{2} — Legendary Artifact — Equipment — rare
Equipped creature gets +3/+0.
As long as equipped creature is attacking, it has first strike and must be blocked by a Dalek if able.
Equip legendary creature {1}
Equip {3}

## Iron-Fist Pulverizer
{4}{R} — Creature — Giant Warrior — 4/5 — common
Reach
Whenever you cast your second spell each turn, this creature deals 2 damage to target opponent. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## To Arms!
{1}{W} — Instant — uncommon
Untap all creatures you control.
Draw a card.

## Pernicious Deed
{1}{B}{G} — Enchantment — rare
{X}, Sacrifice this enchantment: Destroy each artifact, creature, and enchantment with mana value X or less.

## Ashnod the Uncaring
{2}{U}{B}{R} — Legendary Creature — Human Artificer — 1/4 — mythic
Deathtouch
Whenever you activate an ability of an artifact or creature that isn't a mana ability, if one or more permanents were sacrificed to activate it, you may copy that ability. You may choose new targets for the copy. (Sacrificing an artifact for mana to activate an ability doesn't count.)

## Myrkul, Lord of Bones
{4}{W}{B}{G} — Legendary Creature — God — 7/5 — rare
As long as your life total is less than or equal to half your starting life total, Myrkul has indestructible.
Whenever another nontoken creature you control dies, you may exile it. If you do, create a token that's a copy of that card, except it's an enchantment and loses all other card types.

## Void Extrapolator // Omit Variables
{1}{B} // {U/B} — Creature — Aetherborn Warlock // Sorcery — 2/2 — common
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
Threshold — This creature gets +1/+1 as long as there are seven or more cards in your graveyard. // Mill three cards. (Put the top three cards of your library into your graveyard.)

## Refute Destiny
{1}{W} — Sorcery — uncommon
Exile target creature or planeswalker that's green or blue. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Restless Vinestalk
(no cost) — Land — rare
This land enters tapped.
{T}: Add {G} or {U}.
{3}{G}{U}: Until end of turn, this land becomes a 5/5 green and blue Plant creature with trample. It's still a land.
Whenever this land attacks, up to one other target creature has base power and toughness 3/3 until end of turn.

## Sita Varma, Masked Racer
{G}{U} — Legendary Creature — Human Rogue — 2/3 — rare
Exhaust — {X}{G}{G}{U}: Put X +1/+1 counters on Sita Varma. Then you may have the base power and toughness of each other creature you control become equal to Sita Varma's power until end of turn. (Activate each exhaust ability only once.)

## Deathgazer
{3}{B} — Creature — Lizard — 2/2 — uncommon
Whenever this creature blocks or becomes blocked by a nonblack creature, destroy that creature at end of combat.

## Deft Dismissal
{3}{W} — Instant — uncommon
Deft Dismissal deals 3 damage divided as you choose among one, two, or three target attacking or blocking creatures.

## Elvenking's Harper
{1}{U} — Creature — Elf Bard — 2/2 — common
{4}{U}: Target creature can't be blocked this turn.

## Wingmate Roc
{3}{W}{W} — Creature — Bird — 3/4 — mythic
Flying
Raid — When this creature enters, if you attacked this turn, create a 3/4 white Bird creature token with flying.
Whenever this creature attacks, you gain 1 life for each attacking creature.

## Wargate
{X}{G}{W}{U} — Sorcery — rare
Search your library for a permanent card with mana value X or less, put it onto the battlefield, then shuffle.

## Secret of Bloodbending
{U}{U}{U}{U} — Sorcery — Lesson — mythic
As an additional cost to cast this spell, you may waterbend {10}.
You control target opponent during their next combat phase. If this spell's additional cost was paid, you control that player during their next turn instead. (You see all cards that player could see and make all decisions for them.)
Exile Secret of Bloodbending.

## Traitorous Instinct
{3}{R} — Sorcery — common
Gain control of target creature until end of turn. Untap that creature. Until end of turn, it gets +2/+0 and gains haste.

## Surge of Righteousness
{1}{W} — Instant — uncommon
Destroy target black or red creature that's attacking or blocking. You gain 2 life.

## Temur Tawnyback
{2/G}{2/U}{2/R} — Creature — Beast — 4/3 — common
When this creature enters, draw a card, then discard a card.

## Black Panther, Wakandan King
{G}{W} — Legendary Creature — Human Noble Hero — 2/2 — mythic
First strike
Survey the Realm — Whenever Black Panther or another creature you control enters, put a +1/+1 counter on target land you control.
Mine Vibranium — {3}: Move all +1/+1 counters from target land you control onto target creature. If one or more +1/+1 counters are moved this way, you gain that much life and draw a card.

## Mwonvuli Beast Tracker
{1}{G}{G} — Creature — Human Scout — 2/1 — uncommon
When this creature enters, search your library for a creature card with deathtouch, hexproof, reach, or trample and reveal it. Shuffle and put that card on top.

## Don't Worry About It
{1}{G}{U} — Enchantment — Aura — rare
Enchant card in your hand (This Aura remains on the battlefield. If you play enchanted card or it otherwise leaves your hand, put this Aura into the graveyard.)
Enchanted card costs {1} less to cast.
When you cast enchanted card, copy it.

## Davriel's Shadowfugue
{3}{B} — Sorcery — common
Target player discards two cards and loses 2 life.

## Gustha Ebbasdotter
{3}{U}{U} — Legendary Creature — Human Wizard — 3/3 — rare
Protection from red
Whenever you cast your first spell during each opponent's turn, draw three cards, then put two cards from your hand on top of your library in any order.

## Infernal Pet
{2}{B} — Creature — Imp — 2/2 — common
Whenever you cast your second spell each turn, put a +1/+1 counter on this creature and it gains flying until end of turn.

## Blizzard Specter
{2}{U}{B} — Snow Creature — Specter — 2/3 — uncommon
Flying
Whenever this creature deals combat damage to a player, choose one —
• That player returns a permanent they control to its owner's hand.
• That player discards a card.

## Walker of Secret Ways
{2}{U} — Creature — Human Ninja — 1/2 — uncommon
Ninjutsu {1}{U} ({1}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Whenever this creature deals combat damage to a player, look at that player's hand.
{1}{U}: Return target Ninja you control to its owner's hand. Activate only during your turn.

## Perilous Snare
{2}{W} — Artifact — rare
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
When this artifact enters, exile target nonland permanent an opponent controls until this artifact leaves the battlefield.
Max speed — {T}: Put a +1/+1 counter on target creature or Vehicle you control. Activate only as a sorcery.

## Drowned Rusalka
{U} — Creature — Spirit — 1/1 — uncommon
{U}, Sacrifice a creature: Discard a card, then draw a card.

## Captain's Maneuver
{X}{R}{W} — Instant — uncommon
The next X damage that would be dealt to target creature, planeswalker, or player this turn is dealt to another target creature, planeswalker, or player instead.

## Good-Fortune Unicorn
{1}{G}{W} — Creature — Unicorn — 2/2 — uncommon
Whenever another creature you control enters, put a +1/+1 counter on that creature.

## Deadeye Tracker
{B} — Creature — Human Pirate — 1/1 — rare
{1}{B}, {T}: Exile two target cards from an opponent's graveyard. This creature explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Elite Archers
{5}{W} — Creature — Human Soldier Archer — 3/3 — rare
{T}: This creature deals 3 damage to target attacking or blocking creature.

## Goblin Battle Jester
{3}{R} — Creature — Goblin — 2/2 — common
Whenever you cast a red spell, target creature can't block this turn.

## Pumpkin Bombardment
{B/R} — Sorcery — common
As an additional cost to cast this spell, discard a card or pay {2}.
Pumpkin Bombardment deals 3 damage to target creature.

## Momentum
{2}{G} — Enchantment — Aura — uncommon
Enchant creature
At the beginning of your upkeep, you may put a growth counter on this Aura.
Enchanted creature gets +1/+1 for each growth counter on this Aura.

## Vibranium Energy Daggers
{1} — Artifact — Equipment — common
Indestructible (Effects that say "destroy" don't destroy this Equipment.)
Equipped creature gets +2/+2.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Dragonspeaker Shaman
{1}{R}{R} — Creature — Human Barbarian Shaman — 2/2 — uncommon
Dragon spells you cast cost {2} less to cast.

## Mister Negative
{5}{W}{B} — Legendary Creature — Human Villain — 5/5 — mythic
Vigilance, lifelink
Darkforce Inversion — When Mister Negative enters, you may exchange life totals with target opponent. If you lost life this way, draw that many cards.

## Blight Sickle
{2} — Artifact — Equipment — common
Equipped creature gets +1/+0 and has wither. (It deals damage to creatures in the form of -1/-1 counters.)
Equip {2}

## Kaya the Inexorable
{3}{W}{B} — Legendary Planeswalker — Kaya — mythic
+1: Put a ghostform counter on up to one target nontoken creature. It gains "When this creature dies or is put into exile, return it to its owner's hand and create a 1/1 white Spirit creature token with flying."
−3: Exile target nonland permanent.
−7: You get an emblem with "At the beginning of your upkeep, you may cast a legendary spell from your hand, from your graveyard, or from among cards you own in exile without paying its mana cost."

## Muster the Departed
{2}{W} — Enchantment — uncommon
When this enchantment enters, create a 1/1 white Spirit creature token with flying.
Morbid — At the beginning of your end step, if a creature died this turn, populate. (Create a token that's a copy of a creature token you control.)

## Fatal Fumes
{3}{B} — Instant — common
Target creature gets -4/-2 until end of turn.

## Thraximundar
{4}{U}{B}{R} — Legendary Creature — Zombie Assassin — 6/6 — rare
Haste
Whenever Thraximundar attacks, defending player sacrifices a creature of their choice.
Whenever a player sacrifices a creature, you may put a +1/+1 counter on Thraximundar.

## Crypt Champion
{3}{B} — Creature — Zombie — 2/2 — uncommon
Double strike
When this creature enters, each player puts a creature card with mana value 3 or less from their graveyard onto the battlefield.
When this creature enters, sacrifice it unless {R} was spent to cast it.

## Cephalid Sage
{3}{U} — Creature — Octopus — 2/3 — common
Threshold — As long as there are seven or more cards in your graveyard, this creature has "When this creature enters, draw three cards, then discard two cards."

## Pharika's Libation
{2}{B} — Instant — common
Choose one —
• Target opponent sacrifices a creature of their choice.
• Target opponent sacrifices an enchantment of their choice.

## Stratus Dancer
{1}{U} — Creature — Djinn Monk — 2/1 — rare
Flying
Megamorph {1}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
When this creature is turned face up, counter target instant or sorcery spell.

## Xerex Strobe-Knight
{2}{U} — Creature — Human Knight — 2/2 — uncommon
Flying, vigilance
{T}: Create a 2/2 white and blue Knight creature token with vigilance. Activate only if you've cast two or more spells this turn.

## Rapacious Guest
{2}{B} — Creature — Halfling Citizen — 2/2 — rare
Menace
Whenever one or more creatures you control deal combat damage to a player, create a Food token.
Whenever you sacrifice a Food, put a +1/+1 counter on this creature.
When this creature leaves the battlefield, target opponent loses life equal to its power.

## In the Web of War
{3}{R}{R} — Enchantment — rare
Whenever a creature you control enters, it gets +2/+0 and gains haste until end of turn.

## Inspired Sprite
{3}{U} — Creature — Faerie Wizard — 2/2 — uncommon
Flash
Flying
Whenever you cast a Wizard spell, you may untap this creature.
{T}: Draw a card, then discard a card.

## Aura of Dominion
{U}{U} — Enchantment — Aura — uncommon
Enchant creature
{1}, Tap an untapped creature you control: Untap enchanted creature.

## Taskmaster, Mercenary Mimic
{2}{U}{B} — Legendary Creature — Human Mercenary Villain — 3/5 — rare
Photographic Reflexes — At the beginning of your first main phase, until your next turn, Taskmaster becomes a copy of up to one target creature on the battlefield or creature card in a graveyard, except his name is Taskmaster, Mercenary Mimic and he's a legendary Human Mercenary Villain creature.

## Skirsdag Supplicant
{2}{B} — Creature — Human Cleric — 2/3 — common
{B}, {T}, Discard a card: Each player loses 2 life.

## Legion Lieutenant
{W}{B} — Creature — Vampire Knight — 2/2 — uncommon
Other Vampires you control get +1/+1.

## Enhanced Awareness
{4}{U} — Instant — common
Draw three cards, then discard a card.

## Scorchmark
{1}{R} — Instant — common
Scorchmark deals 2 damage to target creature. If that creature would die this turn, exile it instead.

## Storm of Saruman
{4}{U}{U} — Enchantment — mythic
Ward {3}
Whenever you cast your second spell each turn, copy it, except the copy isn't legendary. You may choose new targets for the copy. (A copy of a permanent spell becomes a token.)

## Ransack
{3}{U} — Sorcery — rare
Look at the top five cards of target player's library. Put any number of them on the bottom of that library in any order and the rest on top of the library in any order.

## Virtue of Strength // Garenbrig Growth
{5}{G}{G} // {G} — Enchantment // Sorcery — Adventure — mythic
If you tap a basic land for mana, it produces three times as much of that mana instead. // Return target creature or land card from your graveyard to your hand. (Then exile this card. You may cast the enchantment later from exile.)

## Dire Fleet Warmonger
{1}{B}{R} — Creature — Orc Pirate — 3/3 — uncommon
At the beginning of combat on your turn, you may sacrifice another creature. If you do, this creature gets +2/+2 and gains trample until end of turn. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Grist, Voracious Larva // Grist, the Plague Swarm
{G} — Legendary Creature — Insect // Legendary Planeswalker — Grist — 1/2 — mythic
Deathtouch
Whenever Grist or another creature you control enters, if it entered from your graveyard or you cast it from your graveyard, you may pay {G}. If you do, exile Grist, then return it to the battlefield transformed under its owner's control. // +1: Create a 1/1 black and green Insect creature token, then mill two cards. Put a deathtouch counter on the token if a black card was milled this way.
−2: Destroy target artifact or enchantment.
−6: For each creature card in your graveyard, create a token that's a copy of it, except it's a 1/1 black and green Insect.

## Somberwald Stag
{3}{G}{G} — Creature — Elk — 4/3 — uncommon
When this creature enters, you may have it fight target creature you don't control.

## Fire Giant's Fury
{1}{R} — Sorcery — uncommon
Target Giant you control gets +2/+2 and gains trample until end of turn. Whenever it deals combat damage to a player this turn, exile that many cards from the top of your library. Until the end of your next turn, you may play those cards.

## Kethis, the Hidden Hand
{W}{B}{G} — Legendary Creature — Elf Advisor — 3/4 — mythic
Legendary spells you cast cost {1} less to cast.
Exile two legendary cards from your graveyard: Until end of turn, each legendary card in your graveyard gains "You may play this card from your graveyard."

## Guildsworn Prowler
{1}{B} — Creature — Tiefling Rogue Assassin — 2/1 — common
Deathtouch
When this creature dies, if it wasn't blocking, draw a card.

## Stitcher's Graft
{1} — Artifact — Equipment — rare
Equipped creature gets +3/+3.
Whenever equipped creature attacks, it doesn't untap during its controller's next untap step.
Whenever this Equipment becomes unattached from a permanent, sacrifice that permanent.
Equip {2}

## Join the Dead
{1}{B}{B} — Instant — common
Target creature gets -5/-5 until end of turn.
Descend 4 — That creature gets -10/-10 until end of turn instead if there are four or more permanent cards in your graveyard.

## Lidless Gaze
{2}{B}{R} — Sorcery — rare
Exile the top card of each player's library. Until the end of your next turn, you may play those cards, and mana of any type can be spent to cast those spells.
Flashback {2}{B}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Weight of Spires
{R} — Instant — uncommon
Weight of Spires deals damage to target creature equal to the number of nonbasic lands that creature's controller controls.

## Ashes of the Fallen
{2} — Artifact — rare
As this artifact enters, choose a creature type.
Each creature card in your graveyard has the chosen creature type in addition to its other types.

## Qarsi Revenant
{1}{B}{B} — Creature — Vampire — 3/3 — rare
Flying, deathtouch, lifelink
Renew — {2}{B}, Exile this card from your graveyard: Put a flying counter, a deathtouch counter, and a lifelink counter on target creature. Activate only as a sorcery.
