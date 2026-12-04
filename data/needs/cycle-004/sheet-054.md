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

## Forging the Tyrite Sword
{1}{R}{W} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Create a Treasure token.
III — Search your library for a card named Halvar, God of Battle or an Equipment card, reveal it, put it into your hand, then shuffle.

## Mask of Immolation
{1}{R} — Artifact — Equipment — uncommon
When this Equipment enters, create a 1/1 red Elemental creature token, then attach this Equipment to it.
Equipped creature has "Sacrifice this creature: It deals 1 damage to any target."
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## The Raven Man
{1}{B} — Legendary Creature — Human Wizard — 2/1 — rare
At the beginning of each end step, if a player discarded a card this turn, create a 1/1 black Bird creature token with flying and "This token can't block."
{3}{B}, {T}: Each opponent discards a card. Activate only as a sorcery.

## Eldritch Evolution
{1}{G}{G} — Sorcery — rare
As an additional cost to cast this spell, sacrifice a creature.
Search your library for a creature card with mana value X or less, where X is 2 plus the sacrificed creature's mana value. Put that card onto the battlefield, then shuffle. Exile Eldritch Evolution.

## Eccentric Apprentice
{2}{U} — Creature — Tiefling Wizard — 2/2 — uncommon
Flying
When this creature enters, venture into the dungeon. (Enter the first room or advance to the next room.)
At the beginning of combat on your turn, if you've completed a dungeon, up to one target creature becomes a Bird with base power and toughness 1/1 and flying until end of turn.

## Goblin Flectomancer
{U}{R}{R} — Creature — Goblin Wizard — 2/2 — uncommon
Sacrifice this creature: You may change the targets of target instant or sorcery spell.

## Spectral Procession
{2/W}{2/W}{2/W} — Sorcery — uncommon
Create three 1/1 white Spirit creature tokens with flying.

## Preston Garvey, Minuteman
{2}{R}{G}{W} — Legendary Creature — Human Soldier — 4/4 — mythic
At the beginning of combat on your turn, create a green Aura enchantment token named Settlement attached to up to one target land you control. It has enchant land and "Enchanted land has '{T}: Add one mana of any color.'"
Whenever Preston Garvey attacks, untap each enchanted permanent you control.

## Season of Gathering
{4}{G}{G} — Sorcery — mythic
Choose up to five {P} worth of modes. You may choose the same mode more than once.
{P} — Put a +1/+1 counter on a creature you control. It gains vigilance and trample until end of turn.
{P}{P} — Choose artifact or enchantment. Destroy all permanents of the chosen type.
{P}{P}{P} — Draw cards equal to the greatest power among creatures you control.

## Ulvenwald Bear
{2}{G} — Creature — Bear — 2/2 — common
Morbid — When this creature enters, if a creature died this turn, put two +1/+1 counters on target creature.

## Sheltering Boughs
{2}{G} — Enchantment — Aura — common
Enchant creature
When this Aura enters, draw a card.
Enchanted creature gets +1/+3.

## Rise from the Nether
{6}{R} — Sorcery — Arcane — uncommon
Create a 3/1 black Mindless-One creature token for each noncreature, nonland card in your graveyard.

## Party Dude
{G} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
When this Class enters, each player creates a Food token.
{1}{G}: Level 2
Whenever an artifact an opponent controls is put into a graveyard from the battlefield, draw a card.
{4}{G}: Level 3
Whenever one or more of your opponents are attacked, up to one target attacking creature gets +X/+X until end of turn, where X is the number of cards in your hand.

## Hollow Marauder
{6}{B} — Creature — Specter Rogue — 4/2 — uncommon
This spell costs {1} less to cast for each creature card in your graveyard.
Flying
When this creature enters, any number of target opponents each discard a card. For each of those opponents who didn't discard a card with mana value 4 or greater, draw a card.

## Blighted Bat
{2}{B} — Creature — Zombie Bat — 2/1 — common
Flying
{1}: This creature gains haste until end of turn.

## Kefnet's Monument
{3} — Legendary Artifact — uncommon
Blue creature spells you cast cost {1} less to cast.
Whenever you cast a creature spell, target creature an opponent controls doesn't untap during its controller's next untap step.

## Disruptor Pistol
{2} — Artifact — common
{4}, {T}, Sacrifice this artifact: It deals 5 damage to target creature.

## Nomad Mythmaker
{2}{W} — Creature — Human Nomad Cleric — 2/2 — rare
{W}, {T}: Put target Aura card from a graveyard onto the battlefield under your control attached to a creature you control.

## Nurturing Bristleback
{5}{G}{G} — Creature — Dinosaur — 5/5 — common
When this creature enters, create a 3/3 green Dinosaur creature token.
Forestcycling {2} ({2}, Discard this card: Search your library for a Forest card, reveal it, put it into your hand, then shuffle.)

## Human Torch
{3}{R} — Legendary Creature — Human Hero — 3/2 — mythic
At the beginning of combat on your turn, if you've cast a noncreature spell this turn, Human Torch gains flying, double strike, and haste until end of turn.
Whenever Human Torch attacks, you may pay {R}{G}{W}{U}. If you do, until end of turn, whenever he deals combat damage to an opponent, he deals that much damage to each other opponent.

## Grapple with the Past
{1}{G} — Instant — common
Mill three cards, then you may return a creature or land card from your graveyard to your hand. (To mill three cards, put the top three cards of your library into your graveyard.)

## Battle Mastery
{2}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has double strike. (It deals both first-strike and regular combat damage.)

## Chorale of the Void
{3}{B} — Enchantment — Aura — rare
Enchant creature you control
Whenever enchanted creature attacks, put target creature card from defending player's graveyard onto the battlefield under your control tapped and attacking.
Void — At the beginning of your end step, sacrifice this Aura unless a nonland permanent left the battlefield this turn or a spell was warped this turn.

## Chandra, Novice Pyromancer
{3}{R} — Legendary Planeswalker — Chandra — uncommon
+1: Elementals you control get +2/+0 until end of turn.
−1: Add {R}{R}.
−2: Chandra deals 2 damage to any target.

## Overseer of the Damned
{5}{B}{B} — Creature — Demon — 5/5 — rare
Flying
When this creature enters, you may destroy target creature.
Whenever a nontoken creature an opponent controls dies, create a tapped 2/2 black Zombie creature token.

## Puca's Mischief
{3}{U} — Enchantment — rare
At the beginning of your upkeep, you may exchange control of target nonland permanent you control and target nonland permanent an opponent controls with equal or lesser mana value.

## Soaring Thought-Thief
{U}{B} — Creature — Human Rogue — 1/3 — uncommon
Flash
Flying
As long as an opponent has eight or more cards in their graveyard, Rogues you control get +1/+0.
Whenever one or more Rogues you control attack, each opponent mills two cards.

## Tezzeret, Cruel Machinist
{4}{U}{U} — Legendary Planeswalker — Tezzeret — mythic
+1: Draw a card.
0: Until your next turn, target artifact you control becomes a 5/5 creature in addition to its other types.
−7: Put any number of cards from your hand onto the battlefield face down. They're 5/5 artifact creatures.

## Trove of Temptation
{3}{R} — Enchantment — uncommon
Each opponent must attack you or a planeswalker you control with at least one creature each combat if able.
At the beginning of your end step, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Touch of Brilliance
{3}{U} — Sorcery — common
Draw two cards.

## Roiling Dragonstorm
{1}{U} — Enchantment — uncommon
When this enchantment enters, draw two cards, then discard a card.
When a Dragon you control enters, return this enchantment to its owner's hand.

## No More Lies
{W}{U} — Instant — uncommon
Counter target spell unless its controller pays {3}. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.

## Sanguine Evangelist
{2}{W} — Creature — Vampire Cleric — 2/1 — rare
Battle cry (Whenever this creature attacks, each other attacking creature gets +1/+0 until end of turn.)
When this creature enters or dies, create a 1/1 black Bat creature token with flying.

## Fear of Failed Tests
{4}{U} — Enchantment Creature — Nightmare — 2/7 — uncommon
Whenever this creature deals combat damage to a player, draw that many cards.

## Giada, Font of Hope
{1}{W} — Legendary Creature — Angel — 2/2 — rare
Flying, vigilance
Each other Angel you control enters with an additional +1/+1 counter on it for each Angel you already control.
{T}: Add {W}. Spend this mana only to cast an Angel spell.

## Magnanimous Magistrate
{5}{W} — Creature — Human Advisor — 3/4 — uncommon
This creature enters with five reprieve counters on it.
Whenever another nontoken creature you control dies, if its mana value was 1 or greater, you may remove that many reprieve counters from this creature. If you do, return that card to the battlefield under its owner's control.

## Fleshtaker
{W}{B} — Creature — Human Assassin — 2/2 — uncommon
Whenever you sacrifice another creature, you gain 1 life and scry 1. (Look at the top card of your library. You may put that card on the bottom.)
{1}, Sacrifice another creature: This creature gets +2/+2 until end of turn.

## Kuro, Pitlord
{6}{B}{B}{B} — Legendary Creature — Demon Spirit — 9/9 — rare
At the beginning of your upkeep, sacrifice Kuro unless you pay {B}{B}{B}{B}.
Pay 1 life: Target creature gets -1/-1 until end of turn.

## Nightpack Ambusher
{2}{G}{G} — Creature — Wolf — 4/4 — rare
Flash
Other Wolves and Werewolves you control get +1/+1.
At the beginning of your end step, if you didn't cast a spell this turn, create a 2/2 green Wolf creature token.

## Pygmy Troll
{1}{G} — Creature — Troll — 1/1 — common
Whenever this creature becomes blocked by a creature, this creature gets +1/+1 until end of turn.
{G}: Regenerate this creature.

## Game Preserve
{2}{G} — Enchantment — rare
At the beginning of your upkeep, each player reveals the top card of their library. If all cards revealed this way are creature cards, put those cards onto the battlefield under their owners' control.

## Gruul Signet
{2} — Artifact — common
{1}, {T}: Add {R}{G}.

## Territorial Scythecat
{2}{G} — Creature — Cat — 2/1 — common
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
Landfall — Whenever a land you control enters, put a +1/+1 counter on this creature.

## Conversion Apparatus
{3} — Artifact — rare
{T}: Add {C}.
{3}, {T}: You get {E}{E}{E} (three energy counters).
{T}, Pay {E}{E}{E}: Add three mana in any combination of colors.

## Longshot, Rebel Bowman
{3}{R} — Legendary Creature — Human Rebel Ally — 3/3 — uncommon
Reach (This creature can block creatures with flying.)
Noncreature spells you cast cost {1} less to cast.
Whenever you cast a noncreature spell, Longshot deals 2 damage to each opponent.

## Experimental Frenzy
{3}{R} — Enchantment — rare
You may look at the top card of your library any time.
You may play lands and cast spells from the top of your library.
You can't play lands or cast spells from your hand.
{3}{R}: Destroy this enchantment.

## Arashin Sunshield
{3}{W} — Creature — Human Warrior — 3/4 — common
When this creature enters, exile up to two target cards from a single graveyard.
{W}, {T}: Tap target creature.

## Festergloom
{2}{B} — Sorcery — common
Nonblack creatures get -1/-1 until end of turn.

## Thorn Lieutenant
{1}{G} — Creature — Elf Warrior — 2/3 — rare
Whenever this creature becomes the target of a spell or ability an opponent controls, create a 1/1 green Elf Warrior creature token.
{5}{G}: This creature gets +4/+4 until end of turn.

## Last Night Together
{3}{R}{G} — Sorcery — rare
Choose two target creatures. Untap them. Put two +1/+1 counters on each of them. They gain vigilance, indestructible, and haste until end of turn. After this main phase, there is an additional combat phase. Only the chosen creatures can attack during that combat phase.

## Tokka & Rahzar, Unsupervised
{2}{R} — Legendary Creature — Turtle Wolf Mutant — 3/3 — rare
First strike
Whenever another nontoken creature you control leaves the battlefield, put a +1/+1 counter on Tokka & Rahzar and create a Treasure token. This ability triggers only once each turn.

## Savage Beating
{3}{R}{R} — Instant — mythic
Cast this spell only during combat on your turn.
Choose one —
• Creatures you control gain double strike until end of turn.
• Untap all creatures you control. After this phase, there is an additional combat phase.
Entwine {1}{R} (Choose both if you pay the entwine cost.)

## Vadrok, Apex of Thunder
{U}{R}{W} — Legendary Creature — Elemental Dinosaur Cat — 3/3 — mythic
Mutate {1}{W/U}{R}{R} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Flying, first strike
Whenever this creature mutates, you may cast target noncreature card with mana value 3 or less from your graveyard without paying its mana cost.

## Recoil
{1}{U}{B} — Instant — uncommon
Return target permanent to its owner's hand. Then that player discards a card.

## In Thrall to the Pit
{3}{R} — Sorcery — common
Kicker {2}{B} (You may pay an additional {2}{B} as you cast this spell.)
Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. If this spell was kicked, sacrifice that creature at the beginning of the next end step.

## Ghastly Conscription
{5}{B}{B} — Sorcery — mythic
Exile all creature cards from target player's graveyard in a face-down pile, shuffle that pile, then manifest those cards. (To manifest a card, put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

## Sangrite Backlash
{B/G}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +3/-3.

## Neonate's Rush
{2}{R} — Instant — common
This spell costs {1} less to cast if you control a Vampire.
Neonate's Rush deals 1 damage to target creature and 1 damage to its controller. Draw a card.

## Kumena's Speaker
{G} — Creature — Merfolk Shaman — 1/1 — uncommon
This creature gets +1/+1 as long as you control another Merfolk or an Island.

## Angelfire Crusader
{3}{W} — Creature — Human Soldier Knight — 2/3 — common
{R}: This creature gets +1/+0 until end of turn.

## Cached Defenses
{2}{G} — Sorcery — uncommon
Bolster 3. (Choose a creature with the least toughness among creatures you control and put three +1/+1 counters on it.)

## Bloodhall Priest
{2}{B}{R} — Creature — Vampire Cleric — 4/4 — rare
Whenever this creature enters or attacks, if you have no cards in hand, this creature deals 2 damage to any target.
Madness {1}{B}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Avengers Disassembled
{1}{R}{R} — Sorcery — rare
Choose one or both —
• Avengers Disassembled deals 3 damage to each creature.
• Destroy target land. Its controller may search their library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Vulturous Zombie
{3}{B}{G} — Creature — Plant Zombie — 3/3 — rare
Flying
Whenever a card is put into an opponent's graveyard from anywhere, put a +1/+1 counter on this creature.

## Loporrit Scout
{2}{G} — Creature — Rabbit Scout — 3/2 — common
Whenever another creature you control enters, this creature gets +1/+1 until end of turn.

## Nicol Bolas
{2}{U}{U}{B}{B}{R}{R} — Legendary Creature — Elder Dragon — 7/7 — rare
Flying
At the beginning of your upkeep, sacrifice Nicol Bolas unless you pay {U}{B}{R}.
Whenever Nicol Bolas deals damage to an opponent, that player discards their hand.

## Parish-Blade Trainee
{1}{W} — Creature — Human Soldier — 1/2 — common
Training (Whenever this creature attacks with another creature with greater power, put a +1/+1 counter on this creature.)
When this creature dies, put its counters on target creature you control.

## Sliver Overlord
{W}{U}{B}{R}{G} — Legendary Creature — Sliver Mutant — 7/7 — rare
{3}: Search your library for a Sliver card, reveal that card, put it into your hand, then shuffle.
{3}: Gain control of target Sliver. (This effect lasts indefinitely.)

## Dream Harvest
{5}{U/B}{U/B} — Sorcery — rare
Each opponent exiles cards from the top of their library until they have exiled cards with total mana value 5 or greater this way. Until end of turn, you may cast cards exiled this way without paying their mana costs.

## Garrison Excavator
{3}{R} — Creature — Orc Sorcerer — 3/4 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Whenever one or more cards leave your graveyard, create a 2/2 red and white Spirit creature token.

## Predator's Rapport
{2}{G} — Instant — common
Choose target creature you control. You gain life equal to that creature's power plus its toughness.

## Tezzeret's Simulacrum
{3} — Artifact Creature — Golem — 2/3 — uncommon
{T}: Target opponent loses 1 life. If you control a Tezzeret planeswalker, that player loses 3 life instead.

## Troublemaker Ouphe
{1}{G} — Creature — Ouphe — 2/2 — common
Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
When this creature enters, if it was bargained, exile target artifact or enchantment an opponent controls.

## Slash, Reptile Rampager
{3}{R}{R} — Legendary Creature — Mutant Berserker Turtle — 7/5 — rare
Alliance — Whenever another creature you control enters, Slash deals 2 damage to each opponent.
Whenever Slash attacks, create a 2/2 red Mutant creature token.

## Artificer's Epiphany
{2}{U} — Instant — common
Draw two cards. If you control no artifacts, discard a card.

## Plumes of Peace
{1}{W}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature doesn't untap during its controller's untap step.
Forecast — {W}{U}, Reveal this card from your hand: Tap target creature. (Activate only during your upkeep and only once each turn.)

## Ashaya, Soul of the Wild
{3}{G}{G} — Legendary Creature — Elemental — */* — mythic
Ashaya's power and toughness are each equal to the number of lands you control.
Nontoken creatures you control are Forest lands in addition to their other types. (They're still affected by summoning sickness.)

## Simulacrum Shaper
{1}{G}{G} — Creature — Elf Druid — 2/2 — rare
When this creature enters, you may search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.
When this creature dies, draw a card.

## Sorcerer's Broom
{2} — Artifact Creature — Spirit — 2/1 — uncommon
Whenever you sacrifice another permanent, you may pay {3}. If you do, create a token that's a copy of this creature.

## Marked by Honor
{3}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2 and has vigilance. (Attacking doesn't cause it to tap.)

## Shocking Sharpshooter
{1}{R} — Creature — Human Archer — 1/3 — uncommon
Reach
Whenever another creature you control enters, this creature deals 1 damage to target opponent.

## Treetop Snarespinner
{3}{G} — Creature — Spider — 1/4 — common
Reach (This creature can block creatures with flying.)
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
{2}{G}: Put a +1/+1 counter on target creature you control. Activate only as a sorcery.

## Leonardo, Big Brother
{2}{W} — Legendary Creature — Mutant Ninja Turtle — 1/3 — common
Sneak {W} (You may cast this spell for {W} if you also return an unblocked attacker you control to hand during the declare blockers step. He enters tapped and attacking.)
Leonardo gets +1/+0 for each other creature you control.

## Flickering Spirit
{3}{W} — Creature — Spirit — 2/2 — common
Flying
{3}{W}: Exile this creature, then return it to the battlefield under its owner's control.

## HYDRA Assault Robot
{1}{R} — Artifact Creature — Robot Villain — 1/3 — common
Whenever another Villain and/or artifact you control enters, this creature deals 1 damage to target opponent.

## Territorial Baloth
{4}{G} — Creature — Beast — 4/4 — common
Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.

## Illusionist's Stratagem
{3}{U} — Instant — uncommon
Exile up to two target creatures you control, then return those cards to the battlefield under their owner's control.
Draw a card.

## Thorin's Last Stand
{2}{W}{W} — Instant — common
Choose one —
• Creatures you control get +2/+1 until end of turn.
• Destroy target artifact or enchantment. You gain 2 life.

## Infest
{1}{B}{B} — Sorcery — uncommon
All creatures get -2/-2 until end of turn.

## Venerated Stormsinger
{3}{B} — Creature — Orc Cleric — 3/3 — uncommon
Mobilize 1 (Whenever this creature attacks, create a tapped and attacking 1/1 red Warrior creature token. Sacrifice it at the beginning of the next end step.)
Whenever this creature or another creature you control dies, each opponent loses 1 life and you gain 1 life.

## Feldon, Ronom Excavator
{1}{R} — Legendary Creature — Human Artificer — 2/2 — rare
Haste
Feldon can't block.
Whenever Feldon is dealt damage, exile that many cards from the top of your library. Choose one of them. Until the end of your next turn, you may play that card.

## Rick Jones, Destined Sidekick
{G} — Legendary Creature — Human Advisor — 0/3 — uncommon
{3}, {T}: Mill four cards. You may put a Hero or enchantment card from among those cards into your hand. (To mill four cards, put the top four cards of your library into your graveyard.)

## Public Thoroughfare
(no cost) — Land — common
This land enters tapped.
When this land enters, sacrifice it unless you tap an untapped artifact or land you control.
{T}: Add one mana of any color.

## Trolls of Tel-Jilad
{5}{G}{G} — Creature — Troll Shaman — 5/6 — uncommon
{1}{G}: Regenerate target green creature.

## Manglehorn
{2}{G} — Creature — Beast — 2/2 — uncommon
When this creature enters, you may destroy target artifact.
Artifacts your opponents control enter tapped.

## Sela, Tal Shiar Paradox
{3}{B} — Legendary Creature — Romulan Human Rogue — 3/3 — rare
Whenever Sela attacks, exile up to one target card from a graveyard.
Whenever one or more cards leave your graveyard, create a tapped 2/2 black Romulan creature token.

## Form of the Dinosaur
{4}{R}{R} — Enchantment — rare
When this enchantment enters, your life total becomes 15.
At the beginning of your upkeep, this enchantment deals 15 damage to target creature an opponent controls and that creature deals damage equal to its power to you.

## Hour of Need
{2}{U} — Instant — uncommon
Strive — This spell costs {1}{U} more to cast for each target beyond the first.
Exile any number of target creatures. For each creature exiled this way, its controller creates a 4/4 blue Sphinx creature token with flying.

## Mayhem Devil
{1}{B}{R} — Creature — Devil — 3/3 — uncommon
Whenever a player sacrifices a permanent, this creature deals 1 damage to any target.

## Fishing Gear
{3} — Artifact — Equipment — rare
Whenever equipped creature deals combat damage to a player, exile the top card of that player's library. If it's a permanent card, you may put it onto the battlefield under your control. If you don't, create a 1/1 blue Fish creature token.
Equip {2}

## No Escape
{2}{U} — Instant — common
Counter target creature or planeswalker spell. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.
Scry 1.

## Crew Captain
{B}{R}{G} — Creature — Human Warrior — 4/2 — uncommon
Haste
This creature has indestructible as long as it entered this turn.

## Garruk, Primal Hunter
{2}{G}{G}{G} — Legendary Planeswalker — Garruk — mythic
+1: Create a 3/3 green Beast creature token.
−3: Draw cards equal to the greatest power among creatures you control.
−6: Create a 6/6 green Wurm creature token for each land you control.

## Radiant Strike
{3}{W} — Instant — common
Destroy target artifact or tapped creature. You gain 3 life.

## Backlash
{1}{B}{R} — Instant — uncommon
Tap target untapped creature. That creature deals damage equal to its power to its controller.

## Bleed Dry
{2}{B}{B} — Instant — common
Target creature gets -13/-13 until end of turn. If that creature would die this turn, exile it instead.

## Herd Heirloom
{1}{G} — Artifact — rare
{T}: Add one mana of any color. Spend this mana only to cast a creature spell.
{T}: Until end of turn, target creature you control with power 4 or greater gains trample and "Whenever this creature deals combat damage to a player, draw a card."

## Essence Feed
{5}{B} — Sorcery — common
Target player loses 3 life. You gain 3 life and create three 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."

## Mogg Salvage
{2}{R} — Instant — uncommon
If an opponent controls an Island and you control a Mountain, you may cast this spell without paying its mana cost.
Destroy target artifact.

## Assassin's Trophy
{B}{G} — Instant — rare
Destroy target permanent an opponent controls. Its controller may search their library for a basic land card, put it onto the battlefield, then shuffle.

## Heliod, Sun-Crowned
{2}{W} — Legendary Enchantment Creature — God — 5/5 — mythic
Indestructible
As long as your devotion to white is less than five, Heliod isn't a creature.
Whenever you gain life, put a +1/+1 counter on target creature or enchantment you control.
{1}{W}: Another target creature gains lifelink until end of turn.

## Cunning Breezedancer
{4}{W}{U} — Creature — Dragon — 4/4 — uncommon
Flying
Whenever you cast a noncreature spell, this creature gets +2/+2 until end of turn.

## The Lion-Turtle
{1}{G}{U} — Legendary Creature — Elder Cat Turtle — 3/6 — rare
Reach, vigilance
When The Lion-Turtle enters, you gain 3 life.
The Lion-Turtle can't attack or block unless there are three or more Lesson cards in your graveyard.
{T}: Add one mana of any color.

## Deadeye Quartermaster
{3}{U} — Creature — Human Pirate — 2/2 — uncommon
When this creature enters, you may search your library for an Equipment or Vehicle card, reveal it, put it into your hand, then shuffle.

## Verdant Force
{5}{G}{G}{G} — Creature — Elemental — 7/7 — rare
At the beginning of each upkeep, create a 1/1 green Saproling creature token.

## Curse of the Werefox
{2}{G} — Sorcery — common
Create a Monster Role token attached to target creature you control. When you do, that creature fights up to one target creature you don't control. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1 and has trample. Creatures that fight each deal damage equal to their power to the other.)

## Legion's End
{1}{B} — Sorcery — rare
Exile target creature an opponent controls with mana value 2 or less and all other creatures that player controls with the same name as that creature. Then that player reveals their hand and exiles all cards with that name from their hand and graveyard.

## Binding Negotiation
{1}{B} — Sorcery — uncommon
Target opponent reveals their hand. You may choose a nonland card from it. If you do, they discard it. Otherwise, you may put a face-up exiled card they own into their graveyard.

## Abyssal Lotus
{0} — Artifact — mythic
This artifact enters tapped.
Descend 8 — {T}, Exile this artifact: Add three mana of any one color. Activate only if there are eight or more permanent cards in your graveyard.

## Deepfathom Echo
{2}{G}{U} — Creature — Merfolk Spirit — 4/4 — rare
At the beginning of combat on your turn, this creature explores. Then you may have it become a copy of another creature you control until end of turn. (To have this creature explore, reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Relentless Hunter
{1}{R}{G} — Creature — Human Warrior — 3/3 — uncommon
{1}{R}{G}: This creature gets +1/+1 and gains trample until end of turn.

## Keldon Twilight
{1}{B}{R} — Enchantment — rare
At the beginning of each player's end step, if no creatures attacked this turn, that player sacrifices a creature of their choice that they controlled since the beginning of the turn.

## Sister of Silence
{4}{U} — Creature — Human Knight — 3/3 — rare
Flash
Psychic Abomination — When this creature enters, counter target instant spell, sorcery spell, activated ability, or triggered ability.

## Frogify
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature loses all abilities and is a blue Frog creature with base power and toughness 1/1. (It loses all other card types and creature types.)

## Gleaming Barrier
{2} — Artifact Creature — Wall — 0/4 — common
Defender
When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Strata Scythe
{3} — Artifact — Equipment — rare
Imprint — When this Equipment enters, search your library for a land card, exile it, then shuffle.
Equipped creature gets +1/+1 for each land on the battlefield with the same name as the exiled card.
Equip {3}

## Phantom Nishoba
{5}{G}{W} — Creature — Cat Beast Spirit — 0/0 — rare
Trample
This creature enters with seven +1/+1 counters on it.
Whenever this creature deals damage, you gain that much life.
If damage would be dealt to this creature, prevent that damage. Remove a +1/+1 counter from this creature.

## Breya's Apprentice
{2}{R} — Artifact Creature — Human Artificer — 2/3 — rare
When this creature enters, create a 1/1 colorless Thopter artifact creature token with flying.
{T}, Sacrifice an artifact: Choose one —
• Exile the top card of your library. Until the end of your next turn, you may play that card.
• Target creature gets +2/+0 until end of turn.

## Dark Matter Manipulator
{B} — Creature — Human Warlock — 1/2 — rare
When this creature enters, mill three cards.
This creature gets +2/+0 for every seven cards in your graveyard.

## Crystal Chimes
{3} — Artifact — uncommon
{3}, {T}, Sacrifice this artifact: Return all enchantment cards from your graveyard to your hand.

## Tapping at the Window
{1}{G} — Sorcery — common
Look at the top three cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest into your graveyard.
Flashback {2}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Bala Ged Scorpion
{3}{B} — Creature — Scorpion — 2/3 — common
When this creature enters, you may destroy target creature with power 1 or less.

## Harmonized Crescendo
{4}{U}{U} — Instant — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Choose a creature type. Draw a card for each permanent you control of that type.

## Armored Armadillo
{W} — Creature — Armadillo — 0/4 — common
Ward {1} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
{3}{W}: This creature gets +X/+0 until end of turn, where X is its toughness.

## Paranoid Parish-Blade
{2}{W} — Creature — Human Soldier — 3/2 — uncommon
Delirium — This creature gets +1/+0 and has first strike as long as there are four or more card types among cards in your graveyard.

## Nested Shambler
{B} — Creature — Zombie — 1/1 — common
When this creature dies, create X tapped 1/1 green Squirrel creature tokens, where X is this creature's power.

## Inspiring Veteran
{R}{W} — Creature — Human Knight — 2/2 — uncommon
Other Knights you control get +1/+1.

## Talons of Wildwood
{1}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1 and has trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)
{2}{G}: Return this card from your graveyard to your hand.

## Twisted Reflection
{1}{U} — Instant — uncommon
Choose one —
• Target creature gets -6/-0 until end of turn.
• Switch target creature's power and toughness until end of turn.
Entwine {B} (Choose both if you pay the entwine cost.)

## Merfolk Branchwalker
{1}{G} — Creature — Merfolk Scout — 2/1 — uncommon
When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Turtles in Time
{5}{U}{U} — Sorcery — mythic
Return all creatures to their owners' hands. Each player may shuffle their hand and graveyard into their library, then each player who does draws seven cards.
Exile Turtles in Time.

## Psychic Overload
{3}{U} — Enchantment — Aura — uncommon
Enchant permanent
When this Aura enters, tap enchanted permanent.
Enchanted permanent doesn't untap during its controller's untap step.
Enchanted permanent has "Discard two artifact cards: Untap this permanent."

## Urban Utopia
{1}{G} — Enchantment — Aura — common
Enchant land
When this Aura enters, draw a card.
Enchanted land has "{T}: Add one mana of any color."

## Arcades Sabboth
{2}{G}{G}{W}{W}{U}{U} — Legendary Creature — Elder Dragon — 7/7 — rare
Flying
At the beginning of your upkeep, sacrifice Arcades Sabboth unless you pay {G}{W}{U}.
Each untapped creature you control gets +0/+2 as long as it's not attacking.
{W}: Arcades Sabboth gets +0/+1 until end of turn.

## Verdurous Gearhulk
{3}{G}{G} — Artifact Creature — Construct — 4/4 — mythic
Trample
When this creature enters, distribute four +1/+1 counters among any number of target creatures you control.

## Shredder's Technique
{2}{B} — Sorcery — uncommon
Sneak {B} (You may cast this spell for {B} if you also return an unblocked attacker you control to hand during the declare blockers step.)
Destroy target creature or enchantment. If an enchantment was destroyed this way, you lose 2 life.

## Luminous Rebuke
{4}{W} — Instant — common
This spell costs {3} less to cast if it targets a tapped creature.
Destroy target creature.

## Stormcaller's Boon
{2}{W}{U} — Enchantment — common
Sacrifice this enchantment: Creatures you control gain flying until end of turn.
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)

## Treefolk Mystic
{3}{G} — Creature — Treefolk — 2/4 — common
Whenever this creature blocks or becomes blocked by a creature, destroy all Auras attached to that creature.

## Tooth Collector
{2}{B} — Creature — Human Rogue — 3/2 — uncommon
When this creature enters, target creature an opponent controls gets -1/-1 until end of turn.
Delirium — At the beginning of each opponent's upkeep, if there are four or more card types among cards in your graveyard, target creature that player controls gets -1/-1 until end of turn.

## Shimian Night Stalker
{3}{B}{B} — Creature — Nightstalker — 4/4 — uncommon
{B}, {T}: All damage that would be dealt to you this turn by target attacking creature is dealt to this creature instead.

## Welcome the Dead
{3}{B} — Sorcery — rare
Draw two cards, then discard a card and you lose 2 life. Create X tapped 2/2 black Zombie Druid creature tokens, where X is the number of cards that were put into your graveyard from your hand or library this turn.
Flashback {5}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Juggernaut
{4} — Artifact Creature — Juggernaut — 5/3 — uncommon
This creature attacks each combat if able.
This creature can't be blocked by Walls.

## Pull Under
{5}{B} — Instant — Arcane — common
Target creature gets -5/-5 until end of turn.

## Strength of Will
{1}{G} — Instant — rare
Until end of turn, target creature you control gains indestructible and "Whenever this creature is dealt damage, put that many +1/+1 counters on it."

## Cazur, Ruthless Stalker
{3}{G} — Legendary Creature — Human Warrior — 3/3 — mythic
Partner with Ukkima, Stalking Shadow (When this creature enters, target player may put Ukkima into their hand from their library, then shuffle.)
Whenever a creature you control deals combat damage to a player, put a +1/+1 counter on that creature.

## Sage of the Inward Eye
{2}{U}{R}{W} — Creature — Djinn Wizard — 3/4 — rare
Flying
Whenever you cast a noncreature spell, creatures you control gain lifelink until end of turn.

## Seedling Charm
{G} — Instant — common
Choose one —
• Return target Aura attached to a creature to its owner's hand.
• Regenerate target green creature.
• Target creature gains trample until end of turn.

## Jin-Gitaxias, Progress Tyrant
{5}{U}{U} — Legendary Creature — Phyrexian Praetor — 5/5 — mythic
Whenever you cast an artifact, instant, or sorcery spell, copy that spell. You may choose new targets for the copy. This ability triggers only once each turn. (A copy of a permanent spell becomes a token.)
Whenever an opponent casts an artifact, instant, or sorcery spell, counter that spell. This ability triggers only once each turn.

## Curse of Surveillance
{4}{U} — Enchantment — Aura Curse — rare
Enchant player
At the beginning of enchanted player's upkeep, any number of target players other than that player each draw cards equal to the number of Curses attached to that player.

## Spikeshot Goblin
{2}{R} — Creature — Goblin Shaman — 1/2 — common
{R}, {T}: This creature deals damage equal to its power to any target.

## Bashful Beastie
{4}{G} — Creature — Beast — 5/4 — common
When this creature dies, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

## Hunting Wilds
{3}{G} — Sorcery — uncommon
Kicker {3}{G} (You may pay an additional {3}{G} as you cast this spell.)
Search your library for up to two Forest cards, put them onto the battlefield tapped, then shuffle.
If this spell was kicked, untap all Forests put onto the battlefield this way. They become 3/3 green creatures with haste that are still lands.

## Callous Dismissal
{1}{U} — Sorcery — common
Return target nonland permanent to its owner's hand.
Amass Zombies 1. (Put a +1/+1 counter on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

## Molten Ravager
{2}{R} — Creature — Elemental — 0/4 — common
{R}: This creature gets +1/+0 until end of turn.

## Aven Wind Guide
{2}{W}{U} — Creature — Bird Warrior — 2/3 — uncommon
Flying, vigilance
Creature tokens you control have flying and vigilance.
Embalm {4}{W}{U} ({4}{W}{U}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a white Zombie Bird Warrior with no mana cost. Embalm only as a sorcery.)

## Resplendent Angel
{1}{W}{W} — Creature — Angel — 3/3 — mythic
Flying
At the beginning of each end step, if you gained 5 or more life this turn, create a 4/4 white Angel creature token with flying and vigilance.
{3}{W}{W}{W}: Until end of turn, this creature gets +2/+2 and gains lifelink.

## Boreas Charger
{2}{W} — Creature — Pegasus — 2/1 — rare
Flying
When this creature leaves the battlefield, choose an opponent who controls more lands than you. Search your library for a number of Plains cards equal to the difference, reveal those cards, put one of them onto the battlefield tapped and the rest into your hand, then shuffle.

## Azorius Herald
{2}{W} — Creature — Spirit — 2/1 — uncommon
This creature can't be blocked.
When this creature enters, you gain 4 life.
When this creature enters, sacrifice it unless {U} was spent to cast it.

## Binding Geist // Spectral Binding
{2}{U} — Creature — Spirit // Enchantment — Aura — 3/1 — common
Whenever this creature attacks, target creature an opponent controls gets -2/-0 until end of turn.
Disturb {1}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
Enchanted creature gets -2/-0.
If Spectral Binding would be put into a graveyard from anywhere, exile it instead.

## Glory of Warfare
{2}{R}{W} — Enchantment — rare
During your turn, creatures you control get +2/+0.
During turns other than yours, creatures you control get +0/+2.

## Stalking Leonin
{2}{W} — Creature — Cat Archer — 3/3 — rare
When this creature enters, secretly choose an opponent.
Reveal the player you chose: Exile target creature that's attacking you if it's controlled by the chosen player. Activate only once.

## Rangers' Aetherhive
{1}{G}{U} — Artifact — Vehicle — 3/5 — uncommon
Vigilance
Whenever you activate an exhaust ability, create a 1/1 colorless Thopter artifact creature token with flying.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Frightshroud Courier
{2}{B} — Creature — Zombie — 2/1 — uncommon
You may choose not to untap this creature during your untap step.
{2}{B}, {T}: Target Zombie creature gets +2/+2 and has fear for as long as this creature remains tapped. (It can't be blocked except by artifact creatures and/or black creatures.)

## MacCready, Lamplight Mayor
{W}{B} — Legendary Creature — Human Advisor — 1/3 — rare
Whenever a creature you control with power 2 or less attacks, it gains skulk until end of turn. (It can't be blocked by creatures with greater power.)
Whenever a creature with power 4 or greater attacks you, its controller loses 2 life and you gain 2 life.

## Star-Crowned Stag
{3}{W} — Creature — Elk — 3/3 — common
Whenever this creature attacks, tap target creature defending player controls.

## Arcane Denial
{1}{U} — Instant — common
Counter target spell. Its controller may draw up to two cards at the beginning of the next turn's upkeep.
You draw a card at the beginning of the next turn's upkeep.

## Fecund Greenshell
{3}{G}{G} — Creature — Elemental Turtle — 4/6 — rare
Reach
As long as you control ten or more lands, creatures you control get +2/+2.
Whenever this creature or another creature you control with toughness greater than its power enters, look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped. Otherwise, put it into your hand.

## Vernal Sovereign
{4}{G}{W} — Creature — Elemental Elk — 4/4 — rare
Whenever this creature enters or attacks, create a green and white Elemental creature token with "This token's power and toughness are each equal to the number of creatures you control."

## Necrosavant
{3}{B}{B}{B} — Creature — Zombie Giant — 5/5 — uncommon
{3}{B}{B}, Sacrifice a creature: Return this card from your graveyard to the battlefield. Activate only during your upkeep.

## Wheel of Sun and Moon
{G/W}{G/W} — Enchantment — Aura — rare
Enchant player
If a card would be put into enchanted player's graveyard from anywhere, instead that card is revealed and put on the bottom of that player's library.

## Scroll of Origins
{2} — Artifact — rare
{2}, {T}: Draw a card if you have seven or more cards in hand.

## Storm God's Oracle
{1}{U}{R} — Enchantment Creature — Human Shaman — 1/3 — common
{1}: This creature gets +1/-1 until end of turn.
When this creature dies, it deals 3 damage to any target.

## Broodhatch Nantuko
{1}{G} — Creature — Insect Druid — 1/1 — uncommon
Whenever this creature is dealt damage, you may create that many 1/1 green Insect creature tokens.
Morph {2}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Nissa's Encouragement
{4}{G} — Sorcery — rare
Search your library and graveyard for a card named Forest, a card named Brambleweft Behemoth, and a card named Nissa, Genesis Mage. Reveal those cards, put them into your hand, then shuffle.

## Echo Circlet
{2} — Artifact — Equipment — common
Equipped creature can block an additional creature each combat.
Equip {1}

## Hidden Stag
{1}{G} — Enchantment — rare
Whenever an opponent plays a land, if this permanent is an enchantment, it becomes a 3/2 Elk Beast creature.
Whenever you play a land, if this permanent is a creature, it becomes an enchantment.

## Xolatoyac, the Smiling Flood
{4}{G}{U} — Legendary Creature — Salamander Serpent — 6/6 — mythic
Whenever Xolatoyac enters or attacks, put a flood counter on target land. That land is an Island in addition to its other types for as long as it has a flood counter on it.
At the beginning of your end step, untap each permanent you control with a counter on it.

## Enraged Flamecaster
{2}{R} — Creature — Elemental Sorcerer — 3/2 — common
Reach
Whenever you cast a spell with mana value 4 or greater, this creature deals 2 damage to each opponent.

## Superior Spider-Man
{2}{U}{B} — Legendary Creature — Spider Human Hero — 4/4 — rare
Mind Swap — You may have Superior Spider-Man enter as a copy of any creature card in a graveyard, except his name is Superior Spider-Man and he's a 4/4 Spider Human Hero in addition to his other types. When you do, exile that card.

## Secrets of the Dead
{2}{U} — Enchantment — uncommon
Whenever you cast a spell from your graveyard, draw a card.

## Subdue
{G} — Instant — common
Prevent all combat damage that would be dealt by target creature this turn. That creature gets +0/+X until end of turn, where X is its mana value.

## Lich's Relic
{B} — Artifact — Equipment — rare
When this Equipment enters, you may pay {2}. When you do, for each opponent, destroy up to one target creature or planeswalker that player controls.
Equipped creature gets +2/+1.
Equip {2}

## Surrakar Marauder
{1}{B} — Creature — Surrakar — 2/1 — common
Landfall — Whenever a land you control enters, this creature gains intimidate until end of turn. (It can't be blocked except by artifact creatures and/or creatures that share a color with it.)

## Semblance Anvil
{3} — Artifact — rare
Imprint — When this artifact enters, you may exile a nonland card from your hand.
Spells you cast that share a card type with the exiled card cost {2} less to cast.

## Likeness Looter
{U}{B} — Creature — Faerie Shapeshifter — 1/1 — rare
Flying
{T}: Draw a card, then discard a card.
{X}: This creature becomes a copy of target creature card in your graveyard with mana value X, except it has flying and this ability. Activate only as a sorcery.

## Ill-Gotten Gains
{2}{B}{B} — Sorcery — rare
Exile Ill-Gotten Gains. Each player discards their hand, then returns up to three cards from their graveyard to their hand.

## Skinshifter
{1}{G} — Creature — Human Shaman — 1/1 — rare
{G}: Choose one. Activate only once each turn.
• Until end of turn, this creature becomes a Rhino with base power and toughness 4/4 and gains trample.
• Until end of turn, this creature becomes a Bird with base power and toughness 2/2 and gains flying.
• Until end of turn, this creature becomes a Plant with base power and toughness 0/8.

## Crown of Skemfar
{2}{G}{G} — Enchantment — Aura — rare
Enchant creature
Enchanted creature gets +1/+1 for each Elf you control and has reach.
{2}{G}: Return this card from your graveyard to your hand.

## Penumbra Umbra
{1}{G} — Enchantment — Aura — rare
Enchant creature you control
When Penumbra Umbra is put into a graveyard from the battlefield, create a token that's a copy of enchanted creature, except the token is black.
Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

## Gaea's Anthem
{1}{G}{G} — Enchantment — uncommon
Creatures you control get +1/+1.

## Alter Reality
{1}{U} — Instant — rare
Change the text of target spell or permanent by replacing all instances of one color word with another. (This effect lasts indefinitely.)
Flashback {1}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Sasaya, Orochi Ascendant // Sasaya's Essence
{1}{G}{G} — Legendary Creature — Snake Monk // Legendary Enchantment — 2/3 — rare
Reveal your hand: If you have seven or more land cards in your hand, flip Sasaya. // Whenever a land you control is tapped for mana, add an additional one mana of any type that land produced for each other land you control with the same name as it.

## Undercity Uprising
{2}{B}{G} — Sorcery — common
Creatures you control gain deathtouch until end of turn. Then target creature you control fights target creature you don't control. (Each deals damage equal to its power to the other.)

## Dematerialize
{3}{U} — Sorcery — common
Return target permanent to its owner's hand.
Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Waterbending Lesson
{3}{U} — Sorcery — Lesson — common
Draw three cards. Then discard a card unless you waterbend {2}. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

## The Master of Keys
{X}{W}{U}{B} — Legendary Enchantment Creature — Horror — 3/3 — mythic
Flying
When The Master of Keys enters, put X +1/+1 counters on it and mill twice X cards.
Each enchantment card in your graveyard has escape. The escape cost is equal to the card's mana cost plus exile three other cards from your graveyard. (You may cast cards from your graveyard for their escape cost.)

## Swarm Culler
{3}{B} — Creature — Insect Warrior — 2/4 — common
Flying
Whenever this creature becomes tapped, you may sacrifice another creature or artifact. If you do, draw a card.

## Mount Velus Manticore
{2}{R}{R} — Enchantment Creature — Manticore — 3/4 — common
At the beginning of combat on your turn, you may discard a card. When you do, this creature deals X damage to any target, where X is the number of card types the discarded card has.

## Cosima, God of the Voyage // The Omenkeel
{2}{U} — Legendary Creature — God // Legendary Artifact — Vehicle — 2/4 — rare
At the beginning of your upkeep, you may exile Cosima. If you do, it gains "Whenever a land you control enters, if Cosima is exiled, you may put a voyage counter on it. If you don't, return Cosima to the battlefield with X +1/+1 counters on it and draw X cards, where X is the number of voyage counters on it." // Whenever a Vehicle you control deals combat damage to a player, that player exiles that many cards from the top of their library. You may play lands from among those cards for as long as they remain exiled.
Crew 1

## Belbe, Corrupted Observer
{B}{G} — Legendary Creature — Phyrexian Zombie Elf — 2/2 — rare
At the beginning of each postcombat main phase, the active player adds {C}{C} for each of your opponents who lost life this turn. (Damage causes loss of life.)

## Manaforce Mace
{4} — Artifact — Equipment — uncommon
Domain — Equipped creature gets +1/+1 for each basic land type among lands you control.
Equip {3}

## Oran-Rief Ooze
{2}{G} — Creature — Ooze — 2/2 — rare
When this creature enters, put a +1/+1 counter on target creature you control.
Whenever this creature attacks, put a +1/+1 counter on each attacking creature with a +1/+1 counter on it.

## Tamiyo's Epiphany
{3}{U} — Sorcery — common
Scry 4, then draw two cards.

## Urborg Uprising
{4}{B} — Sorcery — common
Return up to two target creature cards from your graveyard to your hand.
Draw a card.

## Soul Charmer
{2}{W} — Creature — Human Rebel — 2/2 — common
Whenever this creature deals combat damage to a creature, you gain 2 life unless that creature's controller pays {2}.

## Vorinclex // The Grand Evolution
{3}{G}{G} — Legendary Creature — Phyrexian Praetor // Enchantment — Saga — 6/6 — mythic
Reach, trample
When Vorinclex enters, search your library for up to two Forest cards, reveal them, put them into your hand, then shuffle.
{6}{G}{G}: Exile Vorinclex, then return it to the battlefield transformed under its owner's control. Activate only as a sorcery. // (As this Saga enters and after your draw step, add a lore counter.)
I — Mill ten cards. Put up to two creature cards from among the milled cards onto the battlefield.
II — Distribute seven +1/+1 counters among any number of target creatures you control.
III — Until end of turn, creatures you control gain "{1}: This creature fights target creature you don't control." Exile this Saga, then return it to the battlefield (front face up).

## Spurnmage Advocate
{W} — Creature — Human Nomad — 1/1 — uncommon
{T}: Return two target cards from an opponent's graveyard to their hand. Destroy target attacking creature.

## Living Death
{3}{B}{B} — Sorcery — rare
Each player exiles all creature cards from their graveyard, then sacrifices all creatures they control, then puts all cards they exiled this way onto the battlefield.

## Sanctum Seeker
{2}{B}{B} — Creature — Vampire Knight — 3/4 — rare
Whenever a Vampire you control attacks, each opponent loses 1 life and you gain 1 life.

## Pelia, Immortal Innovator
{3}{U} — Legendary Creature — Lanthanite Artificer — 3/3 — uncommon
When Pelia enters, return target creature an opponent controls to its owner's hand.

## Day of Destiny
{3}{W} — Legendary Enchantment — rare
Legendary creatures you control get +2/+2.

## Diregraf Captain
{1}{U}{B} — Creature — Zombie Soldier — 2/2 — uncommon
Deathtouch
Other Zombie creatures you control get +1/+1.
Whenever another Zombie you control dies, target opponent loses 1 life.

## Taken by Nightmares
{2}{B}{B} — Instant — uncommon
Exile target creature. If you control an enchantment, scry 2.

## Crimson Wisps
{R} — Instant — common
Target creature becomes red and gains haste until end of turn. (It can attack and {T} this turn.)
Draw a card.

## Absolving Lammasu
{4}{W} — Creature — Lammasu — 4/3 — uncommon
Flying
When this creature enters, all suspected creatures are no longer suspected.
When this creature dies, you gain 3 life and suspect up to one target creature an opponent controls. (A suspected creature has menace and can't block.)

## Kathari Bomber
{1}{B}{R} — Creature — Bird Shaman — 2/2 — common
Flying
When this creature deals combat damage to a player, create two 1/1 red Goblin creature tokens and sacrifice this creature.
Unearth {3}{B}{R} ({3}{B}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Warchanter Skald
{2}{W} — Creature — Dwarf Cleric — 2/3 — uncommon
Whenever this creature becomes tapped, if it's enchanted or equipped, create a 2/1 red Dwarf Berserker creature token.

## Charmed Stray
{W} — Creature — Cat — 1/1 — common
Lifelink
When this creature enters, put a +1/+1 counter on each other creature you control named Charmed Stray.

## Stormbeacon Blade
{1}{W} — Artifact — Equipment — uncommon
Equipped creature gets +3/+0.
Whenever equipped creature attacks, draw a card if you control three or more attacking creatures.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Spiral into Solitude
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block.
{1}{W}, Blight 1, Sacrifice this Aura: Exile enchanted creature. (To blight 1, put a -1/-1 counter on a creature you control.)

## Flumph
{1}{W} — Creature — Jellyfish — 0/4 — rare
Defender, flying
Whenever this creature is dealt damage, you and target opponent each draw a card.

## Demonic Bargain
{2}{B} — Sorcery — rare
Exile the top thirteen cards of your library, then search your library for a card. Put that card into your hand, then shuffle.

## Desecration Demon
{2}{B}{B} — Creature — Demon — 6/6 — rare
Flying
At the beginning of each combat, any opponent may sacrifice a creature of their choice. If a player does, tap this creature and put a +1/+1 counter on it.

## Signal the Clans
{R}{G} — Instant — rare
Search your library for three creature cards and reveal them. If you reveal three cards with different names, choose one of them at random and put that card into your hand. Shuffle the rest into your library.

## Descendant of Storms
{W} — Creature — Human Soldier — 2/1 — uncommon
Whenever this creature attacks, you may pay {1}{W}. If you do, it endures 1. (Put a +1/+1 counter on it or create a 1/1 white Spirit creature token.)

## Hoar Shade
{3}{B} — Creature — Shade — 1/2 — common
{B}: This creature gets +1/+1 until end of turn.

## Salvage Titan
{4}{B}{B} — Artifact Creature — Golem — 6/4 — rare
You may sacrifice three artifacts rather than pay this spell's mana cost.
Exile three artifact cards from your graveyard: Return this card from your graveyard to your hand.

## Blessing of Frost
{3}{G} — Snow Sorcery — rare
Distribute X +1/+1 counters among any number of creatures you control, where X is the amount of {S} spent to cast this spell. Then draw a card for each creature you control with power 4 or greater.

## Skywise Teachings
{3}{U} — Enchantment — uncommon
Whenever you cast a noncreature spell, you may pay {1}{U}. If you do, create a 2/2 blue Djinn Monk creature token with flying.

## Kaya, Intangible Slayer
{3}{W}{W}{B}{B} — Legendary Planeswalker — Kaya — rare
Hexproof
+2: Each opponent loses 3 life and you gain 3 life.
0: You draw two cards. Then each opponent may scry 1.
−3: Exile target creature or enchantment. If it wasn't an Aura, create a token that's a copy of it, except it's a 1/1 white Spirit creature with flying in addition to its other types.

## Sangrophage
{B}{B} — Creature — Zombie — 3/3 — common
At the beginning of your upkeep, tap this creature unless you pay 2 life.

## Vampiric Feast
{5}{B}{B} — Sorcery — uncommon
Vampiric Feast deals 4 damage to any target and you gain 4 life.

## Incinerate
{1}{R} — Instant — common
Incinerate deals 3 damage to any target. A creature dealt damage this way can't be regenerated this turn.

## Boot Nipper
{1}{B} — Creature — Beast — 2/1 — common
This creature enters with your choice of a deathtouch counter or a lifelink counter on it.

## Akroma's Devoted
{3}{W} — Creature — Human Cleric — 2/4 — uncommon
Cleric creatures have vigilance.

## The Triumph of Anax
{2}{R} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I, II, III — Until end of turn, target creature gains trample and gets +X/+0, where X is the number of lore counters on this Saga.
IV — Target creature you control fights up to one target creature you don't control. (Each deals damage equal to its power to the other.)

## You Are Already Dead
{B} — Instant — common
Destroy target creature that was dealt damage this turn.
Draw a card.

## Specter's Shriek
{B} — Sorcery — uncommon
Target opponent reveals their hand. You may choose a nonland card from it. If you do, that player exiles that card. If a nonblack card is exiled this way, exile a card from your hand.

## Immersturm Battlefield
{1}{R} — Enchantment — Realm — rare
Hosted creatures get +2/+0 and have haste.
Host {1}{R} ({1}{R}: Host target creature at this Realm. A Realm can host any number of creatures. Host only as a sorcery.)

## Manascape Refractor
{3} — Artifact — rare
This artifact enters tapped.
This artifact has all activated abilities of all lands on the battlefield.
You may spend mana as though it were mana of any color to pay the activation costs of this artifact's abilities.

## Dragon Arch
{5} — Artifact — uncommon
{2}, {T}: You may put a multicolored creature card from your hand onto the battlefield.

## Umezawa's Jitte
{2} — Legendary Artifact — Equipment — rare
Whenever equipped creature deals combat damage, put two charge counters on Umezawa's Jitte.
Remove a charge counter from Umezawa's Jitte: Choose one —
• Equipped creature gets +2/+2 until end of turn.
• Target creature gets -1/-1 until end of turn.
• You gain 2 life.
Equip {2}

## Soul Echo
{X}{W}{W} — Enchantment — rare
This enchantment enters with X echo counters on it.
You don't lose the game for having 0 or less life.
At the beginning of your upkeep, sacrifice this enchantment if there are no echo counters on it. Otherwise, target opponent may choose that for each 1 damage that would be dealt to you until your next upkeep, you remove an echo counter from this enchantment instead.

## Key to the Side-Door
{1} — Artifact — uncommon
{2}, {T}: Target creature can't be blocked this turn.
{1}, {T}, Discard a legendary card with the same name as a legendary permanent you control: Draw two cards.

## Clockwork Fox
{3} — Artifact Creature — Fox — 3/2 — common
When this creature leaves the battlefield, you draw two cards and each opponent draws a card.

## Candy Grapple
{1}{B} — Instant — common
Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
Target creature gets -3/-3 until end of turn. If this spell was bargained, that creature gets -5/-5 until end of turn instead.

## Struggle for Project Purity
{3}{U} — Enchantment — rare
As this enchantment enters, choose Brotherhood or Enclave.
• Brotherhood — At the beginning of your upkeep, each opponent draws a card. You draw a card for each card drawn this way.
• Enclave — Whenever a player attacks you with one or more creatures, that player gets twice that many rad counters.

## War Chariot
{3} — Artifact — uncommon
{3}, {T}: Target creature gains trample until end of turn.

## Spin into Myth
{4}{U} — Instant — uncommon
Put target creature on top of its owner's library, then fateseal 2. (To fateseal 2, look at the top two cards of an opponent's library, then put any number of them on the bottom of that player's library and the rest on top in any order.)

## Glistening Oil
{B}{B} — Enchantment — Aura — rare
Enchant creature
Enchanted creature has infect.
At the beginning of your upkeep, put a -1/-1 counter on enchanted creature.
When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

## Salt Road Skirmish
{3}{B} — Sorcery — uncommon
Destroy target creature. Create two 1/1 red Warrior creature tokens. They gain haste until end of turn. Sacrifice them at the beginning of the next end step.

## Whetwheel
{4} — Artifact — rare
{X}{X}, {T}: Target player mills X cards.
Morph {3} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Echoing Ruin
{1}{R} — Sorcery — common
Destroy target artifact and all other artifacts with the same name as that artifact.

## Sanguine Praetor
{6}{B}{B} — Creature — Avatar Praetor — 7/5 — rare
{B}, Sacrifice a creature: Destroy each creature with the same mana value as the sacrificed creature.

## Zhalfirin Decoy
{1}{W} — Creature — Human Soldier — 1/3 — uncommon
{T}: Tap target creature. Activate only if you had a creature enter the battlefield under your control this turn.

## Rhox Bodyguard
{3}{G}{W} — Creature — Rhino Monk Soldier — 2/3 — common
Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
When this creature enters, you gain 3 life.

## Avacyn, Guardian Angel
{2}{W}{W}{W} — Legendary Creature — Angel — 5/4 — rare
Flying, vigilance
{1}{W}: Prevent all damage that would be dealt to another target creature this turn by sources of the color of your choice.
{5}{W}{W}: Prevent all damage that would be dealt to target player or planeswalker this turn by sources of the color of your choice.

## Drain Life
{X}{1}{B} — Sorcery — common
Spend only black mana on X.
Drain Life deals X damage to any target. You gain life equal to the damage dealt, but not more life than the player's life total before the damage was dealt, the planeswalker's loyalty before the damage was dealt, or the creature's toughness.

## Wander in Death
{2}{B} — Sorcery — common
Return up to two target creature cards from your graveyard to your hand.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Gorgon Recluse
{3}{B}{B} — Creature — Gorgon — 2/4 — common
Whenever this creature blocks or becomes blocked by a nonblack creature, destroy that creature at end of combat.
Madness {B}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Deepmuck Desperado
{2}{U} — Creature — Homarid Mercenary — 2/4 — uncommon
Whenever you commit a crime, each opponent mills three cards. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

## Wave of Vitriol
{5}{G}{G} — Sorcery — rare
Each player sacrifices all artifacts, enchantments, and nonbasic lands they control. For each land sacrificed this way, its controller may search their library for a basic land card and put it onto the battlefield tapped. Then each player who searched their library this way shuffles.

## Savage Conception
{3}{G}{G} — Sorcery — uncommon
Create a 3/3 green Beast creature token.
Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

## Aerial Caravan
{4}{U}{U} — Creature — Human Soldier — 4/3 — rare
Flying
{1}{U}{U}: Exile the top card of your library. Until end of turn, you may play that card. (Reveal the card as you exile it.)

## Solar Transformer
{2} — Artifact — uncommon
This artifact enters tapped.
When this artifact enters, you get {E}{E}{E} (three energy counters).
{T}: Add {C}.
{T}, Pay {E}: Add one mana of any color.

## Mossbeard Ancient
{5}{G}{G} — Creature — Treefolk — 7/7 — uncommon
Trample
When this creature enters, you gain 5 life.

## Dragonborn Champion
{2}{R}{G} — Creature — Dragon Warrior — 5/3 — rare
Trample
Whenever a source you control deals 5 or more damage to a player, draw a card.

## Galuf's Final Act
{1}{G} — Instant — uncommon
Until end of turn, target creature gets +1/+0 and gains "When this creature dies, put a number of +1/+1 counters equal to its power on up to one target creature."

## Lost Legion
{1}{B}{B} — Creature — Spirit Knight — 2/3 — common
When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Knuckles the Echidna
{2}{R}{R} — Legendary Creature — Echidna Warrior — 2/4 — mythic
Double strike, trample, haste
Whenever one or more creatures you control deal combat damage to a player, create a Treasure token.
Treasure Hunter — At the beginning of your upkeep, if you control thirty or more artifacts, you win the game.

## Guardian of Tazeem
{3}{U}{U} — Creature — Sphinx — 4/5 — rare
Flying
Landfall — Whenever a land you control enters, tap target creature an opponent controls. If that land is an Island, that creature doesn't untap during its controller's next untap step.

## Stratadon
{10} — Artifact Creature — Beast — 5/5 — uncommon
Domain — This spell costs {1} less to cast for each basic land type among lands you control.
Trample

## Wakandan Shield Guard
{1}{W} — Creature — Human Soldier — 1/1 — common
When this creature enters, create a 1/1 white Soldier creature token.

## Goblin Cratermaker
{1}{R} — Creature — Goblin Warrior — 2/2 — uncommon
{1}, Sacrifice this creature: Choose one —
• This creature deals 2 damage to target creature.
• Destroy target colorless nonland permanent.

## Lotus Cobra
{1}{G} — Creature — Snake — 2/1 — rare
Landfall — Whenever a land you control enters, add one mana of any color.

## Lightning Cloud
{3}{R} — Enchantment — rare
Whenever a player casts a red spell, you may pay {R}. If you do, this enchantment deals 1 damage to any target.

## Rush of Blood
{2}{R} — Instant — uncommon
Target creature gets +X/+0 until end of turn, where X is its power.

## Tasha's Hideous Laughter
{1}{U}{U} — Sorcery — rare
Each opponent exiles cards from the top of their library until that player has exiled cards with total mana value 20 or greater.

## Fractal Tender
{3}{G}{U} — Creature — Elf Wizard — 3/3 — uncommon
Ward {2}
Increment (Whenever you cast a spell, if the amount of mana you spent is greater than this creature's power or toughness, put a +1/+1 counter on this creature.)
At the beginning of each end step, if you put a counter on this creature this turn, create a 0/0 green and blue Fractal creature token and put three +1/+1 counters on it.

## Brain Weevil
{3}{B} — Creature — Insect — 1/1 — common
Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
Sacrifice this creature: Target player discards two cards. Activate only as a sorcery.

## Altar Golem
{7} — Artifact Creature — Golem — */* — rare
Trample
Altar Golem's power and toughness are each equal to the number of creatures on the battlefield.
This creature doesn't untap during your untap step.
Tap five untapped creatures you control: Untap this creature.

## Stature, Size Shifter
{U} — Legendary Creature — Human Hero — 1/1 — uncommon
Stature can't be blocked if her power is 1 or less.
Power-up — {X}{U}{U}: Put X +1/+1 counters on Stature. (Activate each power-up ability only once. Reduce the cost by her mana cost if she entered this turn.)

## Black Mana Battery
{4} — Artifact — rare
{2}, {T}: Put a charge counter on this artifact.
{T}, Remove any number of charge counters from this artifact: Add {B}, then add an additional {B} for each charge counter removed this way.

## Sacred Prey
{G} — Creature — Horse — 1/1 — common
Whenever this creature becomes blocked, you gain 1 life.

## Dream Chisel
{2} — Artifact — rare
Face-down creature spells you cast cost {1} less to cast.

## Scythecat Cub
{1}{G} — Creature — Cat — 2/2 — rare
Trample
Landfall — Whenever a land you control enters, put a +1/+1 counter on target creature you control. If this is the second time this ability has resolved this turn, double the number of +1/+1 counters on that creature instead.

## Solitary Hunter // One of the Pack
{3}{G} — Creature — Human Warrior Werewolf // Creature — Werewolf — 3/4 — common
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Fanatical Fever
{2}{G}{G} — Instant — uncommon
Target creature gets +3/+0 and gains trample until end of turn.

## Enkira, Hostile Scavenger
{3}{B}{G} — Legendary Creature — Human Warrior — 3/3 — mythic
When Enkira, Hostile Scavenger enters, create two Walker tokens. (They're 2/2 black Zombie creatures.)
As long as Enkira is equipped, it must be blocked if able.
Whenever Enkira and at least two Zombies attack, Enkira gains indestructible until end of turn.
