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

## Descent into Madness
{3}{B}{B} — Enchantment — mythic
At the beginning of your upkeep, put a despair counter on this enchantment, then each player exiles X permanents they control and/or cards from their hand, where X is the number of despair counters on this enchantment.

## Rakdos Augermage
{B}{B}{R} — Creature — Human Wizard — 3/2 — rare
First strike
{T}: Reveal your hand and discard a card of target opponent's choice. Then that player reveals their hand and discards a card of your choice. Activate only as a sorcery.

## Reinforced Ronin
{R} — Artifact Creature — Human Samurai — 2/2 — uncommon
Haste
At the beginning of your end step, return this creature to its owner's hand.
Channel — {1}{R}, Discard this card: Draw a card.

## Olivia's Dragoon
{1}{B} — Creature — Vampire Berserker — 2/2 — common
Discard a card: This creature gains flying until end of turn.

## Aven Augur
{3}{U} — Creature — Bird Wizard — 2/2 — common
Flying
Sacrifice this creature: Return up to two target creatures to their owners' hands. Activate only during your upkeep.

## Operations Officer
{3}{W} — Creature — Human Officer — 2/2 — rare
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
When this creature enters, draw a card.
Whenever this creature attacks, put a +1/+1 counter on it.

## Monumental Corruption
{3}{B}{B} — Sorcery — rare
Target player draws X cards and loses X life, where X is the number of artifacts you control.

## Lavinia, Foil to Conspiracy
{1}{W/U}{W/U} — Legendary Creature — Human Detective — 2/3 — rare
Vigilance
Whenever you cast your second spell each turn, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
{T}: Add {C}{C}. Activate only during an opponent's turn.

## Yavimaya Dryad
{1}{G}{G} — Creature — Dryad — 2/1 — uncommon
Forestwalk (This creature can't be blocked as long as defending player controls a Forest.)
When this creature enters, you may search your library for a Forest card, put it onto the battlefield tapped under target player's control, then shuffle.

## Fevered Convulsions
{B}{B} — Enchantment — rare
{2}{B}{B}: Put a -1/-1 counter on target creature.

## Gobbling Ooze
{4}{G} — Creature — Ooze — 3/3 — uncommon
{G}, Sacrifice another creature: Put a +1/+1 counter on this creature.

## Drag to the Bottom
{2}{B}{B} — Sorcery — rare
Domain — Each creature gets -X/-X until end of turn, where X is 1 plus the number of basic land types among lands you control.

## Old-Growth Troll
{G}{G}{G} — Creature — Troll Warrior — 4/4 — rare
Trample
When Old-Growth Troll dies, if it was a creature, return it to the battlefield. It's an Aura enchantment with enchant Forest you control and "Enchanted Forest has '{T}: Add {G}{G}' and '{1}, {T}, Sacrifice this land: Create a tapped 4/4 green Troll Warrior creature token with trample.'"

## Selfless Cathar
{W} — Creature — Human Cleric — 1/1 — common
{1}{W}, Sacrifice this creature: Creatures you control get +1/+1 until end of turn.

## Tawnos, the Toymaker
{3}{G}{U} — Legendary Creature — Human Artificer — 3/5 — rare
Whenever you cast a Beast or Bird creature spell, you may copy it, except the copy is an artifact in addition to its other types. (The copy becomes a token.)

## Type-03 Borg Vessel
{3}{W} — Artifact — Spacecraft — 5/5 — rare
Artifact spells you cast cost {1} less to cast.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 7+.)
7+ | Flying
Whenever you cast a spell, create a 1/1 colorless Borg artifact creature token.

## Erratic Mutation
{2}{U} — Instant — common
Choose target creature. Reveal cards from the top of your library until you reveal a nonland card. That creature gets +X/-X until end of turn, where X is that card's mana value. Put all cards revealed this way on the bottom of your library in any order.

## Test of Endurance
{2}{W}{W} — Enchantment — mythic
At the beginning of your upkeep, if you have 50 or more life, you win the game.

## Ancient Copper Dragon
{4}{R}{R} — Creature — Elder Dragon — 6/5 — mythic
Flying
Whenever this creature deals combat damage to a player, roll a d20. You create a number of Treasure tokens equal to the result.

## Frontline Rebel
{2}{R} — Creature — Human Warrior — 3/3 — common
This creature attacks each combat if able.

## Soul of Migration
{5}{W}{W} — Creature — Elemental — 2/4 — common
Flying
When this creature enters, create two 1/1 white Bird creature tokens with flying.
Evoke {3}{W} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Vivien, Champion of the Wilds
{2}{G} — Legendary Planeswalker — Vivien — rare
You may cast creature spells as though they had flash.
+1: Until your next turn, up to one target creature gains reach and vigilance.
−2: Look at the top three cards of your library. Exile one face down and put the rest on the bottom of your library in any order. For as long as it remains exiled, you may cast it if it's a creature spell.

## Mischievous Pup
{2}{W} — Creature — Dog — 3/1 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
When this creature enters, return up to one other target permanent you control to its owner's hand.

## Viridian Shaman
{2}{G} — Creature — Elf Shaman — 2/2 — uncommon
When this creature enters, destroy target artifact.

## Dawnhart Disciple
{1}{G} — Creature — Human Warlock — 2/2 — common
Whenever another Human you control enters, this creature gets +1/+1 until end of turn.

## Jace, the Perfected Mind
{2}{U}{U/P} — Legendary Planeswalker — Jace — mythic
Compleated ({U/P} can be paid with {U} or 2 life. If life was paid, this planeswalker enters with two fewer loyalty counters.)
+1: Until your next turn, up to one target creature gets -3/-0.
−2: Target player mills three cards. Then if a graveyard has twenty or more cards in it, you draw three cards. Otherwise, you draw a card.
−X: Target player mills three times X cards.

## Footfall Crater
{R} — Enchantment — Aura — uncommon
Enchant land
Enchanted land has "{T}: Target creature gains trample and haste until end of turn."
Cycling {1} ({1}, Discard this card: Draw a card.)

## Kavu Scout
{2}{R} — Creature — Kavu Scout — 0/2 — common
Domain — This creature gets +1/+0 for each basic land type among lands you control.

## Defossilize
{4}{B} — Sorcery — uncommon
Return target creature card from your graveyard to the battlefield. That creature explores, then it explores again. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on that creature, then put the card back or put it into your graveyard. Then repeat this process.)

## Raphael, Ninja Destroyer
{2}{R}{R} — Legendary Creature — Mutant Ninja Turtle — 4/4 — mythic
Raphael must be blocked if able.
Enrage — Whenever Raphael is dealt damage, add that much {R}. Until end of turn, you don't lose this mana as steps and phases end.

## Stalked Researcher
{1}{U} — Creature — Human Wizard — 3/3 — common
Defender
Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, this creature can attack this turn as though it didn't have defender.

## Eiganjo Exemplar
{1}{W} — Enchantment Creature — Human Samurai — 2/1 — common
Whenever a Samurai or Warrior you control attacks alone, it gets +1/+1 until end of turn.

## Spellkeeper Weird
{2}{U} — Creature — Weird — 1/4 — common
{2}, {T}, Sacrifice this creature: Return target instant or sorcery card from your graveyard to your hand.

## Benevolent Offering
{3}{W} — Instant — rare
Choose an opponent. You and that player each create three 1/1 white Spirit creature tokens with flying.
Choose an opponent. You gain 2 life for each creature you control and that player gains 2 life for each creature they control.

## Initiate of Blood // Goka the Unjust
{3}{R} — Creature — Ogre Shaman // Legendary Creature — Ogre Shaman — 2/2 — uncommon
{T}: This creature deals 1 damage to target creature that was dealt damage this turn. When that creature dies this turn, flip this creature. // {T}: Goka deals 4 damage to target creature that was dealt damage this turn.

## Feast of the Unicorn
{3}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +4/+0.

## Lion Heart
{4} — Artifact — Equipment — uncommon
When this Equipment enters, it deals 2 damage to any target.
Equipped creature gets +2/+1.
Equip {2}

## Extractor Demon
{4}{B}{B} — Creature — Demon — 5/5 — rare
Flying
Whenever another creature leaves the battlefield, you may have target player mill two cards.
Unearth {2}{B} ({2}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Cemetery Puca
{1}{U/B}{U/B} — Creature — Shapeshifter — 1/2 — rare
Whenever a creature dies, you may pay {1}. If you do, this creature becomes a copy of that creature, except it has this ability.

## Spireside Infiltrator
{2}{R} — Creature — Human Rogue — 3/2 — common
Whenever this creature becomes tapped, it deals 1 damage to each opponent.

## Larder Zombie
{U} — Creature — Zombie — 1/3 — common
Defender
Tap three untapped creatures you control: Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

## Wojek Siren
{W} — Instant — common
Radiance — Target creature and each other creature that shares a color with it get +1/+1 until end of turn.

## Empress Galina
{3}{U}{U} — Legendary Creature — Merfolk Noble — 1/3 — rare
{U}{U}, {T}: Gain control of target legendary permanent. (This effect lasts indefinitely.)

## Wurmcoil Engine
{6} — Artifact Creature — Phyrexian Wurm — 6/6 — mythic
Deathtouch, lifelink
When this creature dies, create a 3/3 colorless Phyrexian Wurm artifact creature token with deathtouch and a 3/3 colorless Phyrexian Wurm artifact creature token with lifelink.

## Lightning Wolf
{3}{R} — Creature — Wolf — 4/3 — common
{1}{R}: This creature gains first strike until end of turn. Activate only as a sorcery.

## Vizier of the Menagerie
{3}{G} — Creature — Snake Cleric — 3/4 — mythic
You may look at the top card of your library any time.
You may cast creature spells from the top of your library.
You can spend mana of any type to cast creature spells.

## Blessing of Leeches
{2}{B} — Enchantment — Aura — common
Flash
Enchant creature
At the beginning of your upkeep, you lose 1 life.
{0}: Regenerate enchanted creature.

## Lita, Little Orphan Amphibian
{1}{W} — Legendary Creature — Mutant Ninja Turtle — 2/1 — uncommon
Alliance — Whenever another creature you control enters, choose one that hasn't been chosen this turn.
• Put a +1/+1 counter on Lita.
• Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
• Scry 1.

## Emrakul, the World Anew
{12} — Legendary Creature — Eldrazi — 12/12 — mythic
When you cast this spell, gain control of all creatures target player controls.
Flying, protection from spells and from permanents that were cast this turn
When Emrakul leaves the battlefield, sacrifice all creatures you control.
Madness—Pay six {C}.

## Escape Artist
{1}{U} — Creature — Human Wizard — 1/1 — common
This creature can't be blocked.
{U}, Discard a card: Return this creature to its owner's hand.

## Puncture Blast
{2}{R} — Instant — common
Wither (This deals damage to creatures in the form of -1/-1 counters.)
Puncture Blast deals 3 damage to any target.

## Smile at Death
{3}{W}{W} — Enchantment — mythic
At the beginning of your upkeep, return up to two target creature cards with power 2 or less from your graveyard to the battlefield. Put a +1/+1 counter on each of those creatures.

## Expedition Champion
{2}{R} — Creature — Human Warrior — 2/3 — common
This creature gets +2/+0 as long as you control another Warrior.

## Lady Loki, Agent of Chaos
{5}{R} — Legendary Creature — God Sorcerer Villain — 5/5 — rare
Whenever you cast your first instant, sorcery, or Villain spell each turn, exile it, then exile cards from the top of your library until you exile a nonland card. Lady Loki deals damage to each opponent equal to the difference between that spell's mana value and that nonland card's mana value. You may cast that card without paying its mana cost.

## Soulmender
{W} — Creature — Human Cleric — 1/1 — common
{T}: You gain 1 life.

## Metropolis Sprite
{1}{U} — Creature — Faerie Rogue — 1/2 — common
Flying
{U}: This creature gets +1/-1 until end of turn.

## Hint of Insanity
{2}{B} — Sorcery — rare
Target player reveals their hand. That player discards all nonland cards with the same name as another card in their hand.

## Jungle Delver
{G} — Creature — Merfolk Warrior — 1/1 — common
{3}{G}: Put a +1/+1 counter on this creature.

## Satyr Firedancer
{1}{R} — Enchantment Creature — Satyr — 1/1 — rare
Whenever an instant or sorcery spell you control deals damage to an opponent, this creature deals that much damage to target creature that player controls.

## Wedgelight Rammer
{3}{W} — Artifact — Spacecraft — 3/4 — uncommon
When this Spacecraft enters, create a 2/2 colorless Robot artifact creature token.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 9+.)
9+ | Flying, first strike

## Scepter of Empires
{3} — Artifact — uncommon
{T}: This artifact deals 1 damage to target player or planeswalker. It deals 3 damage instead if you control artifacts named Crown of Empires and Throne of Empires.

## Chandra Nalaar
{3}{R}{R} — Legendary Planeswalker — Chandra — mythic
+1: Chandra Nalaar deals 1 damage to target player or planeswalker.
−X: Chandra Nalaar deals X damage to target creature.
−8: Chandra Nalaar deals 10 damage to target player or planeswalker and each creature that player or that planeswalker's controller controls.

## Mysterious Tome // Chilling Chronicle
{2}{U} — Artifact — Book // Artifact — Book — uncommon
{2}, {T}: Draw a card. Transform this artifact. // {1}, {T}: Tap target nonland permanent. Transform this artifact.

## Dream Fracture
{1}{U}{U} — Instant — common
Counter target spell. Its controller draws a card.
Draw a card.

## Druid Lyrist
{G} — Creature — Human Druid — 1/1 — common
{G}, {T}, Sacrifice this creature: Destroy target enchantment.

## Implement of Ferocity
{1} — Artifact — common
{G}, Sacrifice this artifact: Put a +1/+1 counter on target creature. Activate only as a sorcery.
When this artifact is put into a graveyard from the battlefield, draw a card.

## Mutinous Massacre
{3}{B}{B}{R}{R} — Sorcery — rare
Choose odd or even. Destroy each creature with mana value of the chosen quality. Then gain control of all creatures until end of turn. Untap them. They gain haste until end of turn. (Zero is even.)

## Zephyr Singer
{2}{U}{U} — Creature — Siren Pirate — 3/4 — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Flying, vigilance
When this creature enters, put a flying counter on each creature that convoked it.

## Revered Elder
{2}{W} — Creature — Human Cleric — 1/2 — common
{1}: Prevent the next 1 damage that would be dealt to this creature this turn.

## Sweep the Skies
{X}{U}{U} — Sorcery — uncommon
Converge — Create a 1/1 colorless Thopter artifact creature token with flying for each color of mana spent to cast this spell.

## Furious Rise
{2}{R} — Enchantment — uncommon
At the beginning of your end step, if you control a creature with power 4 or greater, exile the top card of your library. You may play that card until you exile another card with this enchantment.

## Jalum Tome
{3} — Artifact — Book — common
{2}, {T}: Draw a card, then discard a card.

## Torment of Scarabs
{3}{B} — Enchantment — Aura Curse — uncommon
Enchant player
At the beginning of enchanted player's upkeep, that player loses 3 life unless they sacrifice a nonland permanent of their choice or discard a card.

## Travel the Overworld
{5}{U}{U} — Sorcery — uncommon
Affinity for Towns (This spell costs {1} less to cast for each Town you control.)
Draw four cards.

## Necromancer's Assistant
{2}{B} — Creature — Zombie — 3/1 — common
When this creature enters, mill three cards.

## Wand of Wonder
{3}{R} — Artifact — rare
{4}, {T}: Roll a d20. Each opponent exiles cards from the top of their library until they exile an instant or sorcery card, then shuffles the rest into their library. You may cast up to X instant and/or sorcery spells from among cards exiled this way without paying their mana costs.
1—9 | X is one.
10—19 | X is two.
20 | X is three.

## Call of the Ring
{1}{B} — Enchantment — rare
At the beginning of your upkeep, the Ring tempts you.
Whenever you choose a creature as your Ring-bearer, you may pay 2 life. If you do, draw a card.

## Barbed Field
{2}{R}{R} — Enchantment — Aura — uncommon
Enchant land
Enchanted land has "{T}: This land deals 1 damage to any target."

## Enigmatic Incarnation
{2}{G}{U} — Enchantment — rare
At the beginning of your end step, you may sacrifice another enchantment. If you do, search your library for a creature card with mana value equal to 1 plus the sacrificed enchantment's mana value, put that card onto the battlefield, then shuffle.

## Volo, Guide to Monsters
{2}{G}{U} — Legendary Creature — Human Wizard — 3/2 — rare
Whenever you cast a creature spell that doesn't share a creature type with a creature you control or a creature card in your graveyard, copy that spell. (A copy of a creature spell becomes a token.)

## Spyglass Siren
{U} — Creature — Siren Pirate — 1/1 — uncommon
Flying
When this creature enters, create a Map token. (It's an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")

## Gnat Alley Creeper
{2}{R} — Creature — Human Rogue — 3/1 — uncommon
This creature can't be blocked by creatures with flying.

## Waiting in the Weeds
{1}{G}{G} — Sorcery — rare
Each player creates a 1/1 green Cat creature token for each untapped Forest they control.

## Cornered Crook
{4}{R} — Creature — Lizard Warrior — 5/4 — uncommon
When this creature enters, you may sacrifice an artifact. When you do, this creature deals 3 damage to any target.

## Ancestral Mask
{2}{G} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+2 for each other enchantment on the battlefield.

## Ajani, Nacatl Pariah // Ajani, Nacatl Avenger
{1}{W} — Legendary Creature — Cat Warrior // Legendary Planeswalker — Ajani — 1/2 — mythic
When Ajani enters, create a 2/1 white Cat Warrior creature token.
Whenever one or more other Cats you control die, you may exile Ajani, then return him to the battlefield transformed under his owner's control. // +2: Put a +1/+1 counter on each Cat you control.
0: Create a 2/1 white Cat Warrior creature token. When you do, if you control a red permanent other than Ajani, he deals damage equal to the number of creatures you control to any target.
−4: Each opponent chooses an artifact, a creature, an enchantment, and a planeswalker from among the nonland permanents they control, then sacrifices the rest.

## Stolen Stark Tech
{1}{B} — Artifact — Equipment — common
Flash
When this Equipment enters, attach it to target creature you control. That creature gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)
Equipped creature gets +1/+0.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Morinfen
{3}{B}{B} — Legendary Creature — Phyrexian Horror — 5/4 — rare
Flying
Cumulative upkeep—Pay 1 life. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)

## Glittering Lion
{2}{W} — Creature — Cat — 2/2 — uncommon
Prevent all damage that would be dealt to this creature.
{3}: Until end of turn, this creature loses "Prevent all damage that would be dealt to this creature." Any player may activate this ability.

## Pyrohemia
{2}{R}{R} — Enchantment — uncommon
At the beginning of the end step, if no creatures are on the battlefield, sacrifice this enchantment.
{R}: This enchantment deals 1 damage to each creature and each player.

## Giant Koi
{4}{U}{U} — Creature — Fish — 5/7 — common
Waterbend {3}: This creature can't be blocked this turn. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)
Islandcycling {2} ({2}, Discard this card: Search your library for an Island card, reveal it, put it into your hand, then shuffle.)

## Flowstone Slide
{X}{2}{R}{R} — Sorcery — rare
All creatures get +X/-X until end of turn.

## Experimental Confectioner
{2}{B} — Creature — Human Peasant — 2/3 — uncommon
When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Whenever you sacrifice a Food, create a 1/1 black Rat creature token with "This token can't block."

## Death Watch
{B} — Enchantment — Aura — common
Enchant creature
When enchanted creature dies, its controller loses life equal to its power and you gain life equal to its toughness.

## Honden of Life's Web
{4}{G} — Legendary Enchantment — Shrine — uncommon
At the beginning of your upkeep, create a 1/1 colorless Spirit creature token for each Shrine you control.

## Skycloud Egg
{1} — Artifact — uncommon
{2}, {T}, Sacrifice this artifact: Add {W}{U}. Draw a card. (Activate only as an instant.)

## Pointed Discussion
{2}{B} — Sorcery — common
You draw two cards, lose 2 life, then create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

## Veteran Brawlers
{1}{R} — Creature — Human Soldier — 4/4 — rare
This creature can't attack if defending player controls an untapped land.
This creature can't block if you control an untapped land.

## Demon of Death's Gate
{6}{B}{B}{B} — Creature — Demon — 9/9 — mythic
You may pay 6 life and sacrifice three black creatures rather than pay this spell's mana cost.
Flying, trample

## Furnace Dragon
{6}{R}{R}{R} — Creature — Dragon — 5/5 — rare
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
Flying
When this creature enters, if you cast it from your hand, exile all artifacts.

## Beseech the Mirror
{1}{B}{B}{B} — Sorcery — mythic
Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
Search your library for a card, exile it face down, then shuffle. If this spell was bargained, you may cast the exiled card without paying its mana cost if that spell's mana value is 4 or less. Put the exiled card into your hand if it wasn't cast this way.

## Grief
{2}{B}{B} — Creature — Elemental Incarnation — 3/2 — mythic
Menace
When this creature enters, target opponent reveals their hand. You choose a nonland card from it. That player discards that card.
Evoke—Exile a black card from your hand.

## Karrthus, Tyrant of Jund
{4}{B}{R}{G} — Legendary Creature — Dragon — 7/7 — mythic
Flying, haste
When Karrthus enters, gain control of all Dragons, then untap all Dragons.
Other Dragon creatures you control have haste.

## Quiet Disrepair
{1}{G} — Enchantment — Aura — common
Enchant artifact or enchantment
At the beginning of your upkeep, choose one —
• Destroy enchanted permanent.
• You gain 2 life.

## Lethal Scheme
{2}{B}{B} — Instant — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Destroy target creature or planeswalker. Each creature that convoked this spell connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

## Sentinel Sliver
{1}{W} — Creature — Sliver — 2/2 — common
Sliver creatures you control have vigilance. (Attacking doesn't cause them to tap.)

## Star of Extinction
{5}{R}{R} — Sorcery — rare
Destroy target land. Star of Extinction deals 20 damage to each creature and each planeswalker.

## Showdown of the Skalds
{2}{R}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Exile the top four cards of your library. Until the end of your next turn, you may play those cards.
II, III — Whenever you cast a spell this turn, put a +1/+1 counter on target creature you control.

## Meathook Massacre II
{X}{X}{B}{B}{B}{B} — Legendary Enchantment — mythic
When Meathook Massacre II enters, each player sacrifices X creatures of their choice.
Whenever a creature you control dies, you may pay 3 life. If you do, return that card under your control with a finality counter on it.
Whenever a creature an opponent controls dies, they may pay 3 life. If they don't, return that card under your control with a finality counter on it.

## Nissa, Genesis Mage
{5}{G}{G} — Legendary Planeswalker — Nissa — mythic
+2: Untap up to two target creatures and up to two target lands.
−3: Target creature gets +5/+5 until end of turn.
−10: Look at the top ten cards of your library. You may put any number of creature and/or land cards from among them onto the battlefield. Put the rest on the bottom of your library in a random order.

## Wolf-Skull Shaman
{1}{G} — Creature — Elf Shaman — 2/2 — uncommon
Kinship — At the beginning of your upkeep, you may look at the top card of your library. If it shares a creature type with this creature, you may reveal it. If you do, create a 2/2 green Wolf creature token.

## Patient Naturalist
{2}{G} — Creature — Human Scout — 2/3 — common
When this creature enters, mill three cards. Put a land card from among the milled cards into your hand. If you can't, create a Treasure token. (To mill three cards, put the top three cards of your library into your graveyard.)

## Metamorphic Wurm
{3}{G}{G} — Creature — Elephant Wurm — 3/3 — uncommon
Threshold — This creature gets +4/+4 as long as there are seven or more cards in your graveyard.

## Bitterheart Witch
{4}{B} — Creature — Human Shaman — 1/2 — uncommon
Deathtouch
When this creature dies, you may search your library for a Curse card, put it onto the battlefield attached to target player, then shuffle.

## Essence Sliver
{3}{W} — Creature — Sliver — 3/3 — special
Whenever a Sliver deals damage, its controller gains that much life.

## Season of Growth
{1}{G} — Enchantment — uncommon
Whenever a creature you control enters, scry 1. (Look at the top card of your library. You may put that card on the bottom.)
Whenever you cast a spell that targets a creature you control, draw a card.

## Utvara Scalper
{1}{R} — Creature — Goblin Scout — 1/2 — common
Flying
This creature attacks each combat if able.

## Raise the Palisade
{4}{U} — Sorcery — rare
Choose a creature type. Return all creatures that aren't of the chosen type to their owners' hands.

## Hapatra, the Desert Frost
{3}{U} — Legendary Creature — Human Wizard — 4/3 — uncommon
When Hapatra enters, for each opponent, tap up to one target creature that player controls. Put a stun counter on each of those creatures. (If a permanent with a stun counter would become untapped, remove one from it instead.)
{2}{U}: Untap target creature.

## Huatli, Poet of Unity // Roar of the Fifth People
{2}{G} — Legendary Creature — Human Warrior Bard // Enchantment — Saga — 2/3 — mythic
When Huatli enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
{3}{R/W}{R/W}: Exile Huatli, then return her to the battlefield transformed under her owner's control. Activate only as a sorcery. // (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I — Create two 3/3 green Dinosaur creature tokens.
II — This Saga gains "Creatures you control have '{T}: Add {R}, {G}, or {W}.'"
III — Search your library for a Dinosaur card, reveal it, put it into your hand, then shuffle.
IV — Dinosaurs you control gain double strike and trample until end of turn.

## Eater of Virtue
{1} — Legendary Artifact — Equipment — rare
Whenever equipped creature dies, exile it.
Equipped creature gets +2/+0.
As long as a card exiled with Eater of Virtue has flying, equipped creature has flying. The same is true for first strike, double strike, deathtouch, haste, hexproof, indestructible, lifelink, menace, protection, reach, trample, and vigilance.
Equip {1}

## Phantom Nantuko
{2}{G} — Creature — Insect Spirit — 0/0 — rare
Trample
This creature enters with two +1/+1 counters on it.
If damage would be dealt to this creature, prevent that damage. Remove a +1/+1 counter from this creature.
{T}: Put a +1/+1 counter on this creature.

## Feral Animist
{1}{R}{G} — Creature — Goblin Shaman — 2/1 — uncommon
{3}: This creature gets +X/+0 until end of turn, where X is its power.

## Tar Pitcher
{3}{R} — Creature — Goblin Shaman — 2/2 — uncommon
{T}, Sacrifice a Goblin: This creature deals 2 damage to any target.

## Blacksnag Buzzard
{2}{B} — Creature — Bird — 2/1 — common
Flying
This creature enters with a +1/+1 counter on it if a creature died this turn.
Plot {1}{B} (You may pay {1}{B} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Sneak Attack
{3}{R} — Enchantment — mythic
{R}: You may put a creature card from your hand onto the battlefield. That creature gains haste. Sacrifice the creature at the beginning of the next end step.

## Dross Harvester
{1}{B}{B} — Creature — Horror — 4/4 — rare
Protection from white
At the beginning of your end step, you lose 4 life.
Whenever a creature dies, you gain 2 life.

## Phantasmal Sphere
{1}{U} — Creature — Illusion — 0/1 — rare
Flying
At the beginning of your upkeep, put a +1/+1 counter on this creature, then sacrifice this creature unless you pay {1} for each +1/+1 counter on it.
When this creature leaves the battlefield, target opponent creates an X/X blue Orb creature token with flying, where X is the number of +1/+1 counters on this creature.

## Weave Fate
{3}{U} — Instant — common
Draw two cards.

## Appa, Steadfast Guardian
{2}{W}{W} — Legendary Creature — Bison Ally — 3/4 — mythic
Flash
Flying
When Appa enters, airbend any number of other target nonland permanents you control. (Exile them. While each one is exiled, its owner may cast it for {2} rather than its mana cost.)
Whenever you cast a spell from exile, create a 1/1 white Ally creature token.

## Tobias, Doomed Conqueror
{2}{W}{U} — Legendary Creature — Human Soldier — 3/2 — uncommon
Flash
When Tobias dies, for each nontoken creature you controlled that died this turn, create a 2/2 black Zombie creature token.

## Vivien's Arkbow
{1}{G} — Legendary Artifact — rare
{X}, {T}, Discard a card: Look at the top X cards of your library. You may put a creature card with mana value X or less from among them onto the battlefield. Put the rest on the bottom of your library in a random order.

## Kjeldoran War Cry
{1}{W} — Instant — common
Creatures you control get +X/+X until end of turn, where X is 1 plus the number of cards named Kjeldoran War Cry in all graveyards.

## Blazing Rootwalla
{R} — Creature — Lizard — 1/1 — uncommon
{R}: This creature gets +2/+0 until end of turn. Activate only once each turn.
Madness {0} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Llanowar Visionary
{2}{G} — Creature — Elf Druid — 2/2 — common
When this creature enters, draw a card.
{T}: Add {G}.

## Infinite Hourglass
{4} — Artifact — rare
At the beginning of your upkeep, put a time counter on this artifact.
All creatures get +1/+0 for each time counter on this artifact.
{3}: Remove a time counter from this artifact. Any player may activate this ability but only during any upkeep step.

## Gargantos, the Endbringer
{2}{B}{G} — Legendary Creature — Elder God Horror — 0/0 — rare
Deathtouch
Gargantos enters with three +1/+1 counters on him.
At the beginning of your upkeep, double the number of +1/+1 counters on Gargantos.
Whenever Gargantos deals combat damage to an opponent, he deals that much damage to each other opponent.

## Toadstool Admirer
{G} — Creature — Ouphe — 1/1 — common
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
{3}{G}: Put a +1/+1 counter on this creature.

## Koll, the Forgemaster
{R}{W} — Legendary Creature — Dwarf Warrior — 2/2 — uncommon
Whenever another nontoken creature you control dies, if it was enchanted or equipped, return it to its owner's hand.
Creature tokens you control that are enchanted or equipped get +1/+1.

## Faces of the Past
{2}{U} — Enchantment — rare
Whenever a creature dies, tap all untapped creatures that share a creature type with it or untap all tapped creatures that share a creature type with it.

## Cateran Enforcer
{3}{B}{B} — Creature — Horror Mercenary — 4/3 — uncommon
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
{4}, {T}: Search your library for a Mercenary permanent card with mana value 4 or less, put it onto the battlefield, then shuffle.

## Duel for Dominance
{1}{G} — Instant — common
Coven — Choose target creature you control and target creature you don't control. If you control three or more creatures with different powers, put a +1/+1 counter on the chosen creature you control. Then the chosen creatures fight each other. (Each deals damage equal to its power to the other.)

## Legion Leadership // Legion Stronghold
{1}{R/W} — Instant // Land — uncommon
Until end of turn, double target creature's power and it gains first strike. // This land enters tapped.
{T}: Add {R} or {W}.

## Flare of Denial
{1}{U}{U} — Instant — rare
You may sacrifice a nontoken blue creature rather than pay this spell's mana cost.
Counter target spell.

## Sarpadian Simulacrum
{R} — Artifact Creature — Goblin — 1/1 — common
Haste
{3}{R}, Sacrifice this creature: It deals 4 damage to target creature.

## Path of Discovery
{3}{G} — Enchantment — rare
Whenever a creature you control enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on the creature, then put the card back or put it into your graveyard.)

## Krile Baldesion
{W}{U} — Legendary Creature — Dwarf Wizard — 2/1 — rare
Lifelink
Trace Aether — Whenever you cast a noncreature spell, you may return target creature card with mana value equal to that spell's mana value from your graveyard to your hand. Do this only once each turn.

## Sequence Engine
{2}{G} — Artifact — rare
{X}, {T}: Exile target creature card with mana value X from a graveyard. Create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it. Activate only as a sorcery.

## Lich Lord of Unx
{1}{U}{B} — Creature — Zombie Wizard — 2/2 — rare
{U}{B}, {T}: Create a 1/1 blue and black Zombie Wizard creature token.
{U}{U}{B}{B}: Target player loses X life and mills X cards, where X is the number of Zombies you control.

## Sift Through Sands
{1}{U}{U} — Instant — Arcane — common
Draw two cards, then discard a card.
If you've cast a spell named Peer Through Depths and a spell named Reach Through Mists this turn, you may search your library for a card named The Unspeakable, put it onto the battlefield, then shuffle.

## Angel of Glory's Rise
{5}{W}{W} — Creature — Angel — 4/6 — rare
Flying
When this creature enters, exile all Zombies, then return all Human creature cards from your graveyard to the battlefield.

## Supper for Spiders
{1}{B} — Instant — rare
Put onto the battlefield under your control all creature cards in your opponents' graveyards that were put there from the battlefield this turn. They are Food artifacts with "{2}, {T}, Sacrifice this artifact: You gain 3 life." (They lose all other types and subtypes.)

## Thornfist Striker
{2}{G} — Creature — Elf Druid — 3/3 — uncommon
Ward {1} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
Infusion — Creatures you control get +1/+0 and have trample as long as you gained life this turn.

## Unending Whisper
{U} — Sorcery — common
Draw a card.
Harmonize {5}{U} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

## Songstitcher
{W} — Creature — Human Cleric — 1/1 — uncommon
{1}{W}: Prevent all combat damage that would be dealt this turn by target attacking creature with flying.

## Lead the Stampede
{2}{G} — Sorcery — uncommon
Look at the top five cards of your library. You may reveal any number of creature cards from among them and put the revealed cards into your hand. Put the rest on the bottom of your library in any order.

## Roaring Slagwurm
{5}{G}{G} — Creature — Wurm — 6/4 — rare
Whenever this creature attacks, tap all artifacts.

## Freedom Fighter Recruit
{1}{R} — Creature — Human Rebel Ally — */2 — common
Freedom Fighter Recruit's power is equal to the number of creatures you control.

## Martyr of Ashes
{R} — Creature — Human Shaman — 1/1 — common
{2}, Reveal X red cards from your hand, Sacrifice this creature: This creature deals X damage to each creature without flying.

## Grim Guardian
{2}{B} — Enchantment Creature — Zombie — 1/4 — common
Constellation — Whenever this creature or another enchantment you control enters, each opponent loses 1 life.

## Ouroboroid
{2}{G}{G} — Creature — Plant Wurm — 1/3 — mythic
At the beginning of combat on your turn, put X +1/+1 counters on each creature you control, where X is this creature's power.

## Vanish into Memory
{2}{W}{U} — Instant — uncommon
Exile target creature. You draw cards equal to that creature's power. At the beginning of your next upkeep, return that card to the battlefield under its owner's control. If you do, discard cards equal to that creature's toughness.

## Deadshot Minotaur
{3}{R}{G} — Creature — Minotaur — 3/4 — common
When this creature enters, it deals 3 damage to target creature with flying.
Cycling {R/G} ({R/G}, Discard this card: Draw a card.)

## Rotcrown Ghoul
{4}{U} — Creature — Zombie — 3/3 — common
When this creature dies, target player mills five cards.

## Nest Invader
{1}{G} — Creature — Eldrazi Drone — 2/2 — common
When this creature enters, create a 0/1 colorless Eldrazi Spawn creature token. It has "Sacrifice this token: Add {C}."

## Zethi, Arcane Blademaster
{1}{W}{U} — Legendary Creature — Human Soldier — 3/3 — rare
Multikicker {W/U}
When Zethi, Arcane Blademaster enters, exile up to X target instant cards from your graveyard, where X is the number of times Zethi was kicked. Put a kick counter on each of them.
Whenever Zethi attacks, copy each exiled card you own with a kick counter on it. You may cast the copies.

## Village Pillagers
{3}{R}{R} — Creature — Goblin Warrior — 5/5 — rare
Wither (This deals damage to creatures in the form of -1/-1 counters.)
When this creature enters, it deals 1 damage to each creature your opponents control.
Whenever a creature an opponent controls with a counter on it dies, you create a tapped Treasure token.

## Harrowing Journey
{4}{B} — Sorcery — uncommon
Target player draws three cards and loses 3 life.

## Cursebreak
{1}{W} — Instant — common
Destroy target enchantment. You gain 2 life.

## Aspiring Aeronaut
{3}{U} — Creature — Human Artificer — 1/2 — common
Flying (This creature can't be blocked except by creatures with flying or reach.)
When this creature enters, create a 1/1 colorless Thopter artifact creature token with flying.

## Champion of the Perished
{B} — Creature — Zombie — 1/1 — rare
Whenever another Zombie you control enters, put a +1/+1 counter on this creature.

## Mistform Shrieker
{3}{U}{U} — Creature — Illusion — 3/3 — uncommon
Flying
{1}: This creature becomes the creature type of your choice until end of turn.
Morph {3}{U}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Rite of the Raging Storm
{3}{R}{R} — Enchantment — uncommon
Creatures named Lightning Rager can't attack you or planeswalkers you control.
At the beginning of each player's upkeep, that player creates a 5/1 red Elemental creature token named Lightning Rager. It has trample, haste, and "At the beginning of the end step, sacrifice this token."

## Reaper of Flight Moonsilver
{3}{W}{W} — Creature — Angel — 3/3 — uncommon
Flying
Delirium — Sacrifice another creature: This creature gets +2/+1 until end of turn. Activate only if there are four or more card types among cards in your graveyard.

## Ward of Lights
{W}{W} — Enchantment — Aura — common
You may cast this spell as though it had flash. If you cast it any time a sorcery couldn't have been cast, the controller of the permanent it becomes sacrifices it at the beginning of the next cleanup step.
Enchant creature
As this Aura enters, choose a color.
Enchanted creature has protection from the chosen color. This effect doesn't remove this Aura.

## Nurturing Peatland
(no cost) — Land — rare
{T}, Pay 1 life: Add {B} or {G}.
{1}, {T}, Sacrifice this land: Draw a card.

## Primary Research
{4}{W} — Enchantment — uncommon
When this enchantment enters, return target nonland permanent card with mana value 3 or less from your graveyard to the battlefield.
At the beginning of your end step, if a card left your graveyard this turn, draw a card.

## Stromkirk Mentor
{3}{B} — Creature — Vampire Soldier — 4/2 — common
When this creature enters, put a +1/+1 counter on another target Vampire you control.

## Anurid Scavenger
{2}{G} — Creature — Frog Beast — 3/3 — uncommon
Protection from black
At the beginning of your upkeep, sacrifice this creature unless you put a card from your graveyard on the bottom of your library.

## Shimmer Dragon
{4}{U}{U} — Creature — Dragon — 5/6 — rare
Flying
As long as you control four or more artifacts, this creature has hexproof. (It can't be the target of spells or abilities your opponents control.)
Tap two untapped artifacts you control: Draw a card.

## Malcator, Purity Overseer
{1}{W}{U} — Legendary Creature — Phyrexian Elephant Wizard — 1/1 — rare
When Malcator enters, create a 3/3 colorless Phyrexian Golem artifact creature token.
At the beginning of your end step, if three or more artifacts entered the battlefield under your control this turn, create a 3/3 colorless Phyrexian Golem artifact creature token.

## Julian Bashir, Frontier Doctor
{2}{W} — Legendary Creature — Human Doctor — 1/1 — rare
Seek out — Whenever you draw your second card each turn, put a +1/+1 counter on Julian Bashir.
Whenever Julian Bashir attacks, return target creature card with mana value X or less from your graveyard to the battlefield, where X is Julian Bashir's power.

## Timberpack Wolf
{1}{G} — Creature — Wolf — 2/2 — common
This creature gets +1/+1 for each other creature you control named Timberpack Wolf.

## Screeching Sliver
{U} — Creature — Sliver — 1/1 — common
All Slivers have "{T}: Target player mills a card."

## Desert Warfare
{3}{G} — Enchantment — rare
Whenever you sacrifice a Desert and whenever a Desert card is put into your graveyard from your hand or library, put that card onto the battlefield under your control at the beginning of your next end step.
At the beginning of combat on your turn, if you control five or more Deserts, create that many 1/1 red, green, and white Sand Warrior creature tokens. They gain haste.

## Hunted Phantasm
{1}{U}{U} — Creature — Spirit — 4/6 — rare
This creature can't be blocked.
When this creature enters, target opponent creates five 1/1 red Goblin creature tokens.

## Lone Rider // It That Rides as One
{1}{W} — Creature — Human Knight // Creature — Eldrazi Horror — 1/1 — uncommon
First strike, lifelink
At the beginning of the end step, if you gained 3 or more life this turn, transform this creature. // First strike, trample, lifelink

## Hunter's Mark
{3}{G} — Instant — uncommon
This spell costs {3} less to cast if it targets a blue permanent you don't control.
This spell can't be countered.
Target creature you control gets +1/+1 until end of turn. Then it deals damage equal to its power to target creature or planeswalker you don't control.

## Mogis, God of Slaughter
{2}{B}{R} — Legendary Enchantment Creature — God — 7/5 — mythic
Indestructible
As long as your devotion to black and red is less than seven, Mogis isn't a creature.
At the beginning of each opponent's upkeep, Mogis deals 2 damage to that player unless they sacrifice a creature of their choice.

## Woodcaller Automaton
{10} — Artifact Creature — Construct — 8/8 — rare
Prototype {2}{G}{G} — 3/3 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
When this creature enters, if you cast it, untap target land you control. It becomes a Treefolk creature with haste and base power and toughness equal to this creature's power and toughness. It's still a land.

## Co-Option Adjutant
{3}{U} — Artifact Creature — Borg — 3/3 — rare
Artifact creatures you control have "Whenever this creature deals combat damage to a player, draw a card."

## Theater of Horrors
{1}{B}{R} — Enchantment — rare
At the beginning of your upkeep, exile the top card of your library.
During your turn, if an opponent lost life this turn, you may play lands and cast spells from among cards exiled with this enchantment.
{3}{R}: This enchantment deals 1 damage to target opponent or planeswalker.

## Scour All Possibilities
{1}{U} — Sorcery — common
Scry 2, then draw a card.
Flashback {4}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Horn of the Mark
{2} — Legendary Artifact — rare
Whenever two or more creatures you control attack a player, look at the top five cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Teller of Tales
{3}{U}{U} — Creature — Spirit — 3/3 — common
Flying
Whenever you cast a Spirit or Arcane spell, you may tap or untap target creature.

## Whirling Strike
{1}{R} — Instant — common
Target creature gets +2/+0 and gains first strike and trample until end of turn.

## Tyrant of Kher Ridges
{4}{R}{R} — Creature — Dragon — 4/5 — rare
Flying
When this creature enters, it deals 4 damage to any target.
{R}: This creature gets +1/+0 until end of turn.

## Hemlock Vial
{1}{B} — Artifact — uncommon
When this artifact enters, you draw a card and you lose 1 life.
{B}, {T}, Sacrifice this artifact: Each equipped creature and Equipment you control gains deathtouch until end of turn.

## Khan, Despot by Design
{4}{R} — Legendary Creature — Human Rogue — 5/4 — uncommon
Trample
When Khan enters, he deals 1 damage to each opponent and each creature your opponents control.

## Boon of the Wish-Giver
{4}{U}{U} — Sorcery — uncommon
Draw four cards.
Cycling {1} ({1}, Discard this card: Draw a card.)

## Gemstone Array
{4} — Artifact — uncommon
{2}: Put a charge counter on this artifact.
Remove a charge counter from this artifact: Add one mana of any color.

## Overlord of the Floodpits
{3}{U}{U} — Enchantment Creature — Avatar Horror — 5/3 — mythic
Impending 4—{1}{U}{U} (If you cast this spell for its impending cost, it enters with four time counters and isn't a creature until the last is removed. At the beginning of your end step, remove a time counter from it.)
Flying
Whenever this permanent enters or attacks, draw two cards, then discard a card.

## Living Lightning, Charged Up
{4}{R} — Legendary Creature — Elemental Hero — 3/3 — uncommon
Flying (This creature can't be blocked except by creatures with flying or reach.)
Haste (This creature can attack and {T} as soon as he comes under your control.)
At the beginning of combat on your turn, another target creature you control gets +1/+0 and gains haste until end of turn.

## Cultivator Colossus
{4}{G}{G}{G} — Creature — Plant Beast — */* — mythic
Trample
Cultivator Colossus's power and toughness are each equal to the number of lands you control.
When this creature enters, you may put a land card from your hand onto the battlefield tapped. If you do, draw a card and repeat this process.

## Palazzo Archers
{2}{G} — Creature — Human Archer — 2/3 — uncommon
Reach
Whenever a creature with flying attacks you or a planeswalker you control, this creature deals damage equal to its power to that creature.

## The Gold Saucer
(no cost) — Land — Town — uncommon
{T}: Add {C}.
{2}, {T}: Flip a coin. If you win the flip, create a Treasure token.
{3}, {T}, Sacrifice two artifacts: Draw a card.

## Wingfold Pteron
{5}{U} — Creature — Dinosaur — 3/6 — common
This creature enters with your choice of a flying counter or a hexproof counter on it. (A creature with hexproof can't be the target of spells or abilities your opponents control.)

## Fire Snake
{4}{R} — Creature — Snake — 3/1 — common
When this creature dies, destroy target land.

## Brazen Borrower // Petty Theft
{1}{U}{U} // {1}{U} — Creature — Faerie Rogue // Instant — Adventure — 3/1 — mythic
Flash
Flying
This creature can block only creatures with flying. // Return target nonland permanent an opponent controls to its owner's hand.

## Clone Shell
{5} — Artifact Creature — Shapeshifter — 2/2 — uncommon
Imprint — When this creature enters, look at the top four cards of your library, exile one face down, then put the rest on the bottom of your library in any order.
When this creature dies, turn the exiled card face up. If it's a creature card, put it onto the battlefield under your control.

## Grasp of Darkness
{B}{B} — Instant — common
Target creature gets -4/-4 until end of turn.

## Ooze Patrol
{3}{G} — Creature — Ooze — 2/2 — uncommon
When this creature enters, mill two cards, then put a +1/+1 counter on this creature for each artifact and/or creature card in your graveyard. (To mill two cards, put the top two cards of your library into your graveyard.)

## Become Brutes
{1}{R} — Sorcery — uncommon
One or two target creatures each gain haste until end of turn. For each of those creatures, create a Monster Role token attached to it. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1 and has trample.)

## Wizard's Lightning
{2}{R} — Instant — uncommon
This spell costs {2} less to cast if you control a Wizard.
Wizard's Lightning deals 3 damage to any target.

## Corrosion
{1}{B}{R} — Enchantment — rare
Cumulative upkeep {1} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
At the beginning of your upkeep, put a rust counter on each artifact target opponent controls. Then destroy each artifact with mana value less than or equal to the number of rust counters on it. Artifacts destroyed this way can't be regenerated.
When this enchantment leaves the battlefield, remove all rust counters from all permanents.

## Eddytrail Hawk
{1}{W} — Creature — Bird — 1/2 — common
Flying
When this creature enters, you get {E}{E} (two energy counters).
Whenever this creature attacks, you may pay {E}. If you do, another target attacking creature gains flying until end of turn.

## Firefist Adept
{4}{R} — Creature — Human Wizard — 3/3 — uncommon
When this creature enters, it deals X damage to target creature an opponent controls, where X is the number of Wizards you control.

## Kai Winn, Faithless Leader
{1}{B} — Legendary Creature — Bajoran Cleric — 3/1 — rare
As Kai Winn enters, choose a nonland card name.
Whenever an opponent casts a spell with the chosen name or activates an ability of a source with the chosen name, that player loses 3 life.

## Haunted Angel
{2}{W} — Creature — Angel — 3/3 — uncommon
Flying
When this creature dies, exile it and each other player creates a 3/3 black Angel creature token with flying.

## Ghave, Guru of Spores
{2}{W}{B}{G} — Legendary Creature — Fungus Shaman — 0/0 — mythic
Ghave enters with five +1/+1 counters on it.
{1}, Remove a +1/+1 counter from a creature you control: Create a 1/1 green Saproling creature token.
{1}, Sacrifice a creature: Put a +1/+1 counter on target creature.

## Sell-Sword Brute
{1}{R} — Creature — Human Mercenary — 2/2 — common
When this creature dies, it deals 2 damage to you.

## Qo'noS Quartermaster
{1}{R} — Creature — Klingon Warrior — 2/2 — rare
Menace
Whenever this creature attacks, add one mana of any color. Until end of turn, you don't lose this mana as steps and phases end.

## Rakdos Signet
{2} — Artifact — uncommon
{1}, {T}: Add {B}{R}.

## Uthros, Titanic Godcore
(no cost) — Land — Planet — mythic
This land enters tapped.
{T}: Add {U}.
Station (Tap another creature you control: Put charge counters equal to its power on this Planet. Station only as a sorcery.)
12+ | {U}, {T}: Add {U} for each artifact you control.

## Colfenor's Urn
{3} — Artifact — rare
Whenever a creature with toughness 4 or greater is put into your graveyard from the battlefield, you may exile it.
At the beginning of the end step, if three or more cards have been exiled with this artifact, sacrifice it. If you do, return those cards to the battlefield under their owner's control.

## Herald of War
{3}{W}{W} — Creature — Angel — 3/3 — rare
Flying
Whenever this creature attacks, put a +1/+1 counter on it.
Angel spells and Human spells you cast cost {1} less to cast for each +1/+1 counter on this creature.

## Chaoslace
{R} — Instant — rare
Target spell or permanent becomes red. (Its mana symbols remain unchanged.)

## Burning-Yard Trainer
{4}{R} — Creature — Human Knight — 3/3 — uncommon
Trample, haste
When this creature enters, another target Knight you control gets +2/+2 and gains trample and haste until end of turn.

## Triceraton Commander
{X}{X}{W}{W} — Creature — Dinosaur Soldier — 2/2 — mythic
Flying
When this creature enters, create X 2/2 white Dinosaur Soldier creature tokens.
Whenever this creature attacks, Dinosaurs you control other than this creature get +1/+1 and gain flying until end of turn.

## Viridian Acolyte
{G} — Creature — Elf Shaman — 1/1 — common
{1}, {T}: Add one mana of any color.

## Wild Celebrants
{3}{R}{R} — Creature — Satyr — 5/3 — common
When this creature enters, you may destroy target artifact.

## Vault 87: Forced Evolution
{3}{G}{U} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Gain control of target non-Mutant creature for as long as you control this Saga.
II — Put a +1/+1 counter on target creature you control. It becomes a Mutant in addition to its other types.
III — Draw cards equal to the greatest power among Mutants you control.

## Syr Ginger, the Meal Ender
{2} — Legendary Artifact Creature — Food Knight — 3/1 — rare
Syr Ginger has trample, hexproof, and haste as long as an opponent controls a planeswalker.
Whenever another artifact you control is put into a graveyard from the battlefield, put a +1/+1 counter on Syr Ginger and scry 1.
{2}, {T}, Sacrifice Syr Ginger: You gain life equal to its power.

## Perilous Forays
{3}{G}{G} — Enchantment — uncommon
{1}, Sacrifice a creature: Search your library for a land card with a basic land type, put it onto the battlefield tapped, then shuffle.

## Cheering Fanatic
{1}{R} — Creature — Goblin — 2/2 — uncommon
Whenever this creature attacks, choose a card name. Spells with the chosen name cost {1} less to cast this turn.

## Centaur Battlemaster
{3}{G}{G} — Creature — Centaur Warrior — 3/3 — uncommon
Heroic — Whenever you cast a spell that targets this creature, put three +1/+1 counters on this creature.

## Chameleon Colossus
{2}{G}{G} — Creature — Shapeshifter — 4/4 — rare
Changeling (This card is every creature type.)
Protection from black
{2}{G}{G}: This creature gets +X/+X until end of turn, where X is its power.

## Angel's Trumpet
{3} — Artifact — uncommon
All creatures have vigilance.
At the beginning of each player's end step, tap all untapped creatures that player controls that didn't attack this turn. This artifact deals damage to the player equal to the number of creatures tapped this way.

## Jasmine Seer
{3}{W} — Creature — Human Wizard — 1/1 — uncommon
{2}{W}, {T}: Reveal any number of white cards in your hand. You gain 2 life for each card revealed this way.

## Uncontrollable Anger
{2}{R}{R} — Enchantment — Aura — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Enchant creature
Enchanted creature gets +2/+2 and attacks each combat if able.

## Spontaneous Mutation
{U} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature gets -X/-0, where X is the number of cards in your graveyard.

## Pinnacle Emissary
{1}{U}{R} — Artifact Creature — Robot — 3/3 — rare
Whenever you cast an artifact spell, create a 1/1 colorless Drone artifact creature token with flying and "This token can block only creatures with flying."
Warp {U/R} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Sower of Discord
{4}{B}{B} — Creature — Demon — 6/6 — rare
Flying
As this creature enters, choose two players.
Whenever damage is dealt to one of the chosen players, the other chosen player also loses that much life.

## Natural State
{G} — Instant — common
Destroy target artifact or enchantment with mana value 3 or less.

## Vizier of Tumbling Sands
{2}{U} — Creature — Human Cleric — 1/3 — common
{T}: Untap another target permanent.
Cycling {1}{U} ({1}{U}, Discard this card: Draw a card.)
When you cycle this card, untap target permanent.

## Soulquake
{3}{U}{U}{B}{B} — Sorcery — rare
Return all creatures on the battlefield and all creature cards in graveyards to their owners' hands.

## Granger Guildmage
{G} — Creature — Human Wizard — 1/1 — common
{R}, {T}: This creature deals 1 damage to any target and 1 damage to you.
{W}, {T}: Target creature gains first strike until end of turn.

## Doc Ock's Henchmen
{2}{U} — Creature — Human Villain — 2/1 — common
Flash
Whenever this creature attacks, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

## Lonis, Cryptozoologist
{G}{U} — Legendary Creature — Snake Elf Scout — 1/2 — rare
Whenever another nontoken creature you control enters, investigate.
{T}, Sacrifice X Clues: Target opponent reveals the top X cards of their library. You may put a nonland permanent card with mana value X or less from among them onto the battlefield under your control. That player puts the rest on the bottom of their library in a random order.

## Skullslither Worm
{3}{B} — Creature — Worm — 3/3 — uncommon
When this creature enters, each opponent discards a card. For each opponent who can't, put two +1/+1 counters on this creature.

## Null Caller
{3}{B} — Creature — Vampire Shaman — 2/4 — uncommon
{3}{B}, Exile a creature card from your graveyard: Create a tapped 2/2 black Zombie creature token.

## Spider-Man, Miles Morales
{4}{G}{G} — Legendary Creature — Spider Human Hero — 5/5 — mythic
Vigilance, trample (Attacking doesn't cause this creature to tap. He can deal excess combat damage to the player he's attacking.)
Whenever Spider-Man enters or attacks, put a +1/+1 counter on each other creature you control. Those creatures gain trample until end of turn.

## Battery Bearer
{2}{G}{U} — Creature — Human Artificer — 3/4 — uncommon
Creatures you control have "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell."
Whenever you cast an artifact spell with mana value 6 or greater, draw a card.

## Captain Jonathan Archer
{2}{G} — Legendary Creature — Human Officer — 3/3 — rare
When Captain Archer enters, create Porthos, a legendary 1/1 green Dog creature token.
Federation — {G}, {T}: Target creature you control gets +X/+X until end of turn, where X is the number of creature types among non-Borg creatures you control. Activate only as a sorcery.

## Stonefury
{3}{R}{R} — Instant — common
Stonefury deals damage to target creature equal to the number of lands you control.

## Akroma's Vengeance
{4}{W}{W} — Sorcery — rare
Destroy all artifacts, creatures, and enchantments.
Cycling {3} ({3}, Discard this card: Draw a card.)

## Blight Herder
{5} — Creature — Eldrazi Processor — 4/5 — rare
When you cast this spell, you may put two cards your opponents own from exile into their owners' graveyards. If you do, create three 1/1 colorless Eldrazi Scion creature tokens. They have "Sacrifice this token: Add {C}."

## Hidden Retreat
{2}{W} — Enchantment — rare
Put a card from your hand on top of your library: Prevent all damage that would be dealt by target instant or sorcery spell this turn.

## Library
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {U} or {R}.
{4}, {T}: Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Natural Connection
{2}{G} — Instant — common
Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Gilded Assault Cart
{1}{R}{R} — Artifact — Vehicle — 5/1 — uncommon
Trample
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)
Sacrifice two Treasures: Return this card from your graveyard to your hand.

## Illusory Angel
{2}{U} — Creature — Angel Illusion — 4/4 — uncommon
Cast this spell only if you've cast another spell this turn.
Flying

## Lumithread Field
{1}{W} — Enchantment — common
Creatures you control get +0/+1.
Morph {1}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Furnace Spirit
{2}{R} — Creature — Spirit — 1/1 — common
Haste
{R}: This creature gets +1/+0 until end of turn.

## Bristly Bill, Spine Sower
{1}{G} — Legendary Creature — Plant Druid — 2/2 — mythic
Landfall — Whenever a land you control enters, put a +1/+1 counter on target creature.
{3}{G}{G}: Double the number of +1/+1 counters on each creature you control.

## Mutual Destruction
{B} — Sorcery — common
This spell has flash as long as you control a permanent with flash.
As an additional cost to cast this spell, sacrifice a creature.
Destroy target creature.

## Desolation Giant
{2}{R}{R} — Creature — Giant — 3/3 — rare
Kicker {W}{W} (You may pay an additional {W}{W} as you cast this spell.)
When this creature enters, destroy all other creatures you control. If it was kicked, destroy all other creatures instead.

## Ulamog, the Ceaseless Hunger
{10} — Legendary Creature — Eldrazi — 10/10 — mythic
When you cast this spell, exile two target permanents.
Indestructible
Whenever Ulamog attacks, defending player exiles the top twenty cards of their library.

## Dromoka, the Eternal
{3}{G}{W} — Legendary Creature — Dragon — 5/5 — rare
Flying
Whenever a Dragon you control attacks, bolster 2. (Choose a creature with the least toughness among creatures you control and put two +1/+1 counters on it.)

## Culling Scales
{3} — Artifact — rare
At the beginning of your upkeep, destroy target nonland permanent with the lowest mana value. (If two or more permanents are tied for lowest, target any one of them.)

## Uneasy Partings
{3}{U} — Instant — common
This spell costs {1} less to cast if it targets an attacking nontoken creature.
Target creature's owner puts it on their choice of the top or bottom of their library.

## Merfolk Windrobber
{U} — Creature — Merfolk Rogue — 1/1 — uncommon
Flying
Whenever this creature deals combat damage to a player, that player mills a card. (They put the top card of their library into their graveyard.)
Sacrifice this creature: Draw a card. Activate only if an opponent has eight or more cards in their graveyard.

## Concerted Effort
{2}{W}{W} — Enchantment — rare
At the beginning of each upkeep, creatures you control gain flying until end of turn if a creature you control has flying. The same is true for fear, first strike, double strike, landwalk, protection, trample, and vigilance.

## Dáin, Lord of the Iron Hills
{1}{W} — Legendary Creature — Dwarf Noble — 2/2 — uncommon
Vigilance
Storied (If you control three or more artifacts, legendaries, and/or Sagas, you have an enduring story for the rest of the game.)
As long as you have an enduring story, creatures can't attack you unless their controller pays {1} for each of those creatures.

## Vampire Charmseeker
{6}{U}{B} — Creature — Vampire Wizard — 3/4 — uncommon
Assist (Another player can pay up to {6} of this spell's cost.)
Flying
When this creature enters, return target instant, sorcery, or creature card from a graveyard to its owner's hand.

## Surrakar Banisher
{4}{U} — Creature — Surrakar — 3/3 — common
When this creature enters, you may return target tapped creature to its owner's hand.

## Chaos Wand
{3} — Artifact — rare
{4}, {T}: Target opponent exiles cards from the top of their library until they exile an instant or sorcery card. You may cast that card without paying its mana cost. Then put the exiled cards that weren't cast this way on the bottom of that library in a random order.

## Moment of Glory
{W} — Sorcery — common
Put a +1/+1 counter on target creature you control. If this spell was cast from a graveyard, also put a +1/+1 counter on each other creature you control.
Flashback {4}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Tangletrove Kelp
{5}{U}{U} — Artifact Creature — Clue Plant — 6/6 — rare
Ward {2}
At the beginning of each combat, other Clues you control become 6/6 Plant creatures in addition to their other types until end of turn.
{2}, Sacrifice this creature: Draw a card.

## Ashe, Princess of Dalmasca
{2}{W} — Legendary Creature — Human Rebel Noble — 3/2 — uncommon
Whenever Ashe attacks, look at the top five cards of your library. You may reveal an artifact card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Thrilling Discovery
{R}{W} — Sorcery — common
You gain 2 life. Then you may discard two cards. If you do, draw three cards.

## Scryb Ranger
{1}{G} — Creature — Faerie Ranger — 1/1 — uncommon
Flash
Flying, protection from blue
Return a Forest you control to its owner's hand: Untap target creature. Activate only once each turn.

## Field Surgeon
{1}{W} — Creature — Human Cleric — 1/1 — common
Tap an untapped creature you control: Prevent the next 1 damage that would be dealt to target creature this turn.

## Mordenkainen's Polymorph
{1}{U} — Instant — common
Until end of turn, target creature becomes a Dragon with base power and toughness 4/4 and gains flying. (It loses all other creature types.)

## Pit Automaton
{2} — Artifact Creature — Construct — 0/4 — uncommon
Defender
{T}: Add {C}{C}. Spend this mana only to activate abilities.
{2}, {T}: When you next activate an exhaust ability that isn't a mana ability this turn, copy it. You may choose new targets for the copy.

## Systems Override
{2}{R} — Sorcery — uncommon
Gain control of target artifact or creature until end of turn. Untap that permanent. It gains haste until end of turn. If it's a Spacecraft, put ten charge counters on it. If you do, remove ten charge counters from it at the beginning of the next end step.

## Take into Custody
{U} — Instant — common
Tap target creature. It doesn't untap during its controller's next untap step.

## Minor Misstep
{U} — Instant — uncommon
Counter target spell with mana value 1 or less.

## Champion of Lambholt
{1}{G}{G} — Creature — Human Warrior — 1/1 — rare
Creatures with power less than this creature's power can't block creatures you control.
Whenever another creature you control enters, put a +1/+1 counter on this creature.

## Sandsteppe Scavenger
{4}{G} — Creature — Dog Scout — 2/2 — common
When this creature enters, bolster 2. (Choose a creature with the least toughness among creatures you control and put two +1/+1 counters on it.)

## Sivvi's Ruse
{2}{W}{W} — Instant — uncommon
If an opponent controls a Mountain and you control a Plains, you may cast this spell without paying its mana cost.
Prevent all damage that would be dealt this turn to creatures you control.

## Hero of Bladehold
{2}{W}{W} — Creature — Human Knight — 3/4 — mythic
Battle cry (Whenever this creature attacks, each other attacking creature gets +1/+0 until end of turn.)
Whenever this creature attacks, create two 1/1 white Soldier creature tokens that are tapped and attacking.

## Seismic Mage
{3}{R} — Creature — Human Spellshaper — 1/1 — rare
{2}{R}, {T}, Discard a card: Destroy target land.

## Eagles of the North
{5}{W} — Creature — Bird Soldier — 3/3 — common
Flying
When this creature enters, creatures you control get +1/+0 and gain first strike until end of turn.
Plainscycling {1} ({1}, Discard this card: Search your library for a Plains card, reveal it, put it into your hand, then shuffle.)

## Canopy Cover
{1}{G} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature can't be blocked except by creatures with flying or reach.
Enchanted creature can't be the target of spells or abilities your opponents control.

## Wizard's Retort
{1}{U}{U} — Instant — uncommon
This spell costs {1} less to cast if you control a Wizard.
Counter target spell.

## Squall, SeeD Mercenary
{2}{W}{B} — Legendary Creature — Human Knight Mercenary — 3/4 — rare
Rough Divide — Whenever a creature you control attacks alone, it gains double strike until end of turn.
Whenever Squall deals combat damage to a player, return target permanent card with mana value 3 or less from your graveyard to the battlefield.

## Fatal Mutation
{B} — Enchantment — Aura — uncommon
Enchant creature
When enchanted creature is turned face up, destroy it. It can't be regenerated.

## Twists and Turns // Mycoid Maze
{G} — Enchantment // Land — Cave — uncommon
If a creature you control would explore, instead you scry 1, then that creature explores.
When this enchantment enters, target creature you control explores.
When a land you control enters, if you control seven or more lands, transform this enchantment. // (Transforms from Twists and Turns.)
{T}: Add {G}.
{3}{G}, {T}: Look at the top four cards of your library. You may reveal a creature card from among them and put that card into your hand. Put the rest on the bottom of your library in a random order.

## Kefka, Dancing Mad
{5}{B}{R} — Legendary Creature — Human Wizard — 6/6 — rare
During your turn, Kefka has indestructible.
At the beginning of your end step, exile a card at random from each opponent's graveyard. You may cast any number of spells from among cards exiled this way without paying their mana costs. Then each player who owns a spell you cast this way loses life equal to its mana value.
